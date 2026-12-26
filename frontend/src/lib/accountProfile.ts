interface Account {
  username?: string;
  role: string;
  avatar?: string | null;
}

// Keep the protected login name for authentication and account management.
export function getAccountProfile(user: Account | null, fallback = "用户") {
  if (user?.username === "admin" && user.role === "admin") {
    return { displayName: "卷卷勿扰", avatarUrl: "/avatars/juanjuan.jpg" };
  }
  return {
    displayName: user?.username || fallback,
    avatarUrl: user?.avatar?.trim() || undefined
  };
}

export function getChatProfile(user: (Account & { userId: string }) | null) {
  const profile = getAccountProfile(user, user?.userId);
  return /^\d+$/.test(profile.displayName) ? { ...profile, displayName: "用户" } : profile;
}
