import { Box, Button, FormControl, FormLabel, Input, Heading, VStack, Text, Link } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    navigate('/profiles');
  };

  return (
    <Box maxW="md" mx="auto" mt={24} p={8} borderWidth="1px" borderRadius="lg" boxShadow="lg">
      <Heading mb={8} textAlign="center">WELCOME</Heading>
      <form onSubmit={onSubmit}>
        <VStack spacing={4}>
          <FormControl>
            <FormLabel>Email</FormLabel>
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </FormControl>
          <FormControl>
            <FormLabel>Password</FormLabel>
            <Input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </FormControl>
          <Button colorScheme="teal" width="full" type="submit">
            Login
          </Button>
          <Text fontSize="sm" color="gray.500" mt={2}>
            Forgot your password? <Link color="teal.500" href="#">Reset here</Link>
          </Text>
        </VStack>
      </form>
    </Box>
  );
}
