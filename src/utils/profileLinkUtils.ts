// Utility functions for handling profile links in transfers

export interface ProfileLinkData {
  userId: string;
  userName: string;
  userEmail: string;
  isValid: boolean;
}

// Mock user database - in real app this would come from backend
const mockUserDatabase = [
  { id: "u1", name: "John Doe", email: "john@example.com" },
  { id: "u2", name: "Jane Smith", email: "jane@example.com" },
  { id: "u3", name: "Bob Johnson", email: "bob@example.com" },
  { id: "u4", name: "Alice Brown", email: "alice@example.com" },
  { id: "u5", name: "Charlie Wilson", email: "charlie@example.com" },
  { id: "admin1", name: "Admin User", email: "admin@example.com" },
  { id: "agent1", name: "Agent Mike", email: "mike@example.com" },
  { id: "company1", name: "Tech Corp", email: "contact@techcorp.com" },
];

/**
 * Parse a profile link to extract user information
 * Expected format: https://platform.com/profile/userId (full URL only)
 */
export const parseProfileLink = (link: string): ProfileLinkData => {
  // Remove whitespace
  const trimmedLink = link.trim();

  if (!trimmedLink) {
    return {
      userId: "",
      userName: "",
      userEmail: "",
      isValid: false,
    };
  }

  // Only accept full URLs with profile/ path
  if (!trimmedLink.includes("profile/")) {
    return {
      userId: "",
      userName: "",
      userEmail: "",
      isValid: false,
    };
  }

  // Extract user ID from profile URL
  const userId = trimmedLink.split("profile/").pop() || "";

  if (!userId) {
    return {
      userId: "",
      userName: "",
      userEmail: "",
      isValid: false,
    };
  }

  // Find user in database
  const user = mockUserDatabase.find((u) => u.id === userId);

  if (user) {
    return {
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      isValid: true,
    };
  }

  return {
    userId: userId,
    userName: "",
    userEmail: "",
    isValid: false,
  };
};

/**
 * Validate if a profile link is in correct format
 */
export const validateProfileLink = (link: string): boolean => {
  const parsed = parseProfileLink(link);
  return parsed.isValid;
};

/**
 * Get user suggestions based on partial input
 */
export const getUserSuggestions = (
  input: string
): Array<{ id: string; name: string; email: string }> => {
  if (!input.trim()) return [];

  const searchTerm = input.toLowerCase();
  return mockUserDatabase
    .filter(
      (user) =>
        user.name.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm) ||
        user.id.toLowerCase().includes(searchTerm)
    )
    .slice(0, 5); // Limit to 5 suggestions
};

/**
 * Generate a profile link for a user
 */
export const generateProfileLink = (userId: string): string => {
  return `https://platform.com/profile/${userId}`;
};
