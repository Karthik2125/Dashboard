import { profiles } from '../data/profiles';
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Flex,
  IconButton,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Avatar,
  Heading,
  Text,
  Stack,
} from "@chakra-ui/react";
import { ChevronLeftIcon, ChevronRightIcon } from "@chakra-ui/icons";

export default function ProfileDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const idx = profiles.findIndex(p => String(p.id) === id);
  const profile = profiles[idx];
  const prevIdx = (idx - 1 + profiles.length) % profiles.length;
  const nextIdx = (idx + 1) % profiles.length;

  return (
    <Box maxW="md" mx="auto" p={8} bg="white" borderRadius="lg" boxShadow="lg">
      <Flex justify="space-between" mb={6} align="center">
        <IconButton
          icon={<ChevronLeftIcon />}
          onClick={() => navigate(`/profile/${profiles[prevIdx].id}`)}
          aria-label="Previous Profile"
          _hover={{ bg: "teal.100" }}
        />
        <Avatar size="2xl" src={profile.avatar} />
        <IconButton
          icon={<ChevronRightIcon />}
          onClick={() => navigate(`/profile/${profiles[nextIdx].id}`)}
          aria-label="Next Profile"
          _hover={{ bg: "teal.100" }}
        />
      </Flex>

      <Box textAlign="center" mb={6}>
        <Heading size="lg" mb={2}>{profile.name}</Heading>
        <Text fontSize="md" color="gray.600">{profile.role}</Text>
      </Box>

      <Flex justify="space-around" mb={6}>
        <Box textAlign="center">
          <Text fontSize="sm" color="gray.500">Age</Text>
          <Text fontWeight="bold">{profile.age}</Text>
        </Box>
        <Box textAlign="center">
          <Text fontSize="sm" color="gray.500">Experience</Text>
          <Text fontWeight="bold">{profile.experience}</Text>
        </Box>
        <Box textAlign="center">
          <Text fontSize="sm" color="gray.500">Followers</Text>
          <Text fontWeight="bold">{profile.followers}</Text>
        </Box>
      </Flex>

      <Tabs variant="enclosed" colorScheme="teal">
        <TabList mb={4}>
          <Tab>Personal Info</Tab>
          <Tab>School/Work</Tab>
          <Tab>Education</Tab>
          <Tab>Hobbies</Tab>
        </TabList>
        <TabPanels>
          <TabPanel>
            <Text>Personal summary and background.</Text>
          </TabPanel>
          <TabPanel>
            <Text>Work experience and school history.</Text>
          </TabPanel>
          <TabPanel>
            <Text>Education degree and certifications.</Text>
          </TabPanel>
          <TabPanel>
            <Text>Hobbies and interests.</Text>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </Box>
  );
}
