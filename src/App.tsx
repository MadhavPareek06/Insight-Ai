import { Authenticator, Button, Heading, View, Flex, Text } from '@aws-amplify/ui-react';
import PhotoUploader from './components/PhotoUploader';
import PhotoGallery from './components/PhotoGallery'; // Import the gallery

function App() {
  return (
    <Authenticator>
      {({ signOut, user }) => (
        <Flex as="main" direction="column" alignItems="center" className="min-h-screen bg-gray-100 p-4 sm:p-8">
          <View as="header" className="w-full max-w-5xl flex justify-between items-center mb-8">
            <Heading level={1} className="text-2xl sm:text-3xl font-bold text-gray-800">
              InsightAI
            </Heading>
            <Flex alignItems="center" gap="1rem">
              <Text className="hidden sm:block">Hello, {user?.signInDetails?.loginId}</Text>
              <Button onClick={signOut} variation="primary">
                Sign Out
              </Button>
            </Flex>
          </View>
          
          <PhotoUploader />

          <hr className="w-full max-w-5xl my-8 border-gray-300" />

          <PhotoGallery /> 

        </Flex>
      )}
    </Authenticator>
  );
}

export default App;