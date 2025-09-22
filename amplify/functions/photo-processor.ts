import { AppSyncResolverHandler } from 'aws-lambda';
import { RekognitionClient, DetectLabelsCommand, DetectTextCommand } from '@aws-sdk/client-rekognition';
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { randomUUID } from "crypto";

const awsRegion = process.env.AWS_REGION || 'ap-south-1';
const rekognitionClient = new RekognitionClient({ region: awsRegion });
const ddbDocClient = DynamoDBDocumentClient.from(new DynamoDBClient({ region: awsRegion }));

const PHOTO_TABLE_NAME = process.env.PHOTO_TABLE_NAME;
const BUCKET_NAME = process.env.BUCKET_NAME;

export const handler: AppSyncResolverHandler<{ fileName: string }, string> = async (event) => {
  const { fileName } = event.arguments;

  if (!event.identity || !('sub' in event.identity)) {
    throw new Error('User not authenticated.');
  }
  const ownerId = event.identity.sub;
  const fullS3Key = `private/${ownerId}/${fileName}`;

  console.log(`Processing object ${fullS3Key} from bucket ${BUCKET_NAME}`);

  try {
    const [labelsResponse, textResponse] = await Promise.all([
      rekognitionClient.send(new DetectLabelsCommand({
        Image: { S3Object: { Bucket: BUCKET_NAME, Name: fullS3Key } },
        MaxLabels: 15, MinConfidence: 75,
      })),
      rekognitionClient.send(new DetectTextCommand({
        Image: { S3Object: { Bucket: BUCKET_NAME, Name: fullS3Key } },
      })),
    ]);

    const labels = labelsResponse.Labels?.map(l => l.Name || '').filter(Boolean) || [];
    const detectedText = textResponse.TextDetections?.filter(t => t.Type === 'LINE').map(t => t.DetectedText || '').filter(Boolean) || [];
    const photoId = randomUUID();
    const now = new Date().toISOString();

    await ddbDocClient.send(new PutCommand({
      TableName: PHOTO_TABLE_NAME,
      Item: { id: photoId, owner: ownerId, s3Key: fullS3Key, labels, detectedText, createdAt: now, updatedAt: now, __typename: "Photo" }
    }));

    console.log(`Successfully created photo record ${photoId}`);
    return `Successfully processed ${fileName}`;

  } catch (error) {
    console.error('ERROR processing image:', error);
    throw new Error('Failed to process image.');
  }
};