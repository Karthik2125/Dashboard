import { SimpleGrid, Box, Avatar, Heading, Text, Button } from "@chakra-ui/react";

export default function ProfileGrid({ profiles, onViewProfile }) {
  return (
    <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8} p={8}>
      {profiles.map(profile => (
        <Box
          key={profile.id}
          p={6}
          borderRadius="lg"
          boxShadow="md"
          textAlign="center"
          transition="all 0.3s ease"
          _hover={{ boxShadow: "lg", transform: "scale(1.05)" }}
        >
          <Avatar size="xl" src={profile.avatar} mb={4} mx="auto" />
          <Heading size="md" mb={2}>{profile.name}</Heading>
          <Text color="gray.500" mb={4}>{profile.role}</Text>
          <Button colorScheme="teal" onClick={() => onViewProfile(profile.id)}>
            View Profile
          </Button>
        </Box>
      ))}
    </SimpleGrid>
  );
}
