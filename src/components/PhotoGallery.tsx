import { useState, useEffect } from 'react';
import { generateClient } from 'aws-amplify/data';
import { getUrl } from 'aws-amplify/storage';
import { Flex, Card, Image, Text, Heading } from '@aws-amplify/ui-react';

// NOTE: The client is now created INSIDE the component function
const client = generateClient<Schema>();

type PhotoWithUrl = Schema['Photo']['type'] & { url?: string };

export default function PhotoGallery() {
  const [photos, setPhotos] = useState<Array<PhotoWithUrl>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPhotos = async () => {
      setLoading(true);
      try {
        const { data: photoRecords, errors } = await client.models.Photo.list();
        if (errors) throw new Error(errors.map(e => e.message).join('\n'));

        const photosWithUrls = await Promise.all(
          photoRecords.map(async (photo) => {
            const urlResult = await getUrl({
              key: photo.s3Key,
              options: { accessLevel: 'private' },
            });
            return { ...photo, url: urlResult.url.toString() };
          })
        );
        setPhotos(photosWithUrls);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    fetchPhotos();
  }, []);

  if (loading) return <Text>Loading photos...</Text>;
  if (error) return <Text color="red.600">Error: {error}</Text>;

  return (
    <Flex direction="column" alignItems="center" className="w-full max-w-5xl mt-8">
      <Heading level={2} className="mb-4">Your Gallery</Heading>
      {photos.length === 0 ? (
        <Text>You haven't uploaded any photos yet.</Text>
      ) : (
        <Flex direction="row" wrap="wrap" justifyContent="center" gap="1rem">
          {photos.map((photo) => (
            <Card key={photo.id} variation="elevated" className="w-full max-w-xs">
              <Image src={photo.url} alt={`Photo ${photo.s3Key}`} width="100%" />
              <Flex direction="column" padding="1rem">
                <Heading level={5}>Detected Labels:</Heading>
                <Text fontSize="small">{photo.labels?.join(', ') || 'None'}</Text>
                <Heading level={5} className="mt-2">Detected Text:</Heading>
                <Text fontSize="small">{photo.detectedText?.join(', ') || 'None'}</Text>
              </Flex>
            </Card>
          ))}
        </Flex>
      )}
    </Flex>
  );
}