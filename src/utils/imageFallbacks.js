export const getAvatarUrl = (user) => {
  return user?.avatar?.url || null;
};

export const getBannerUrl = (user) => {
  return user?.banner?.url || null;
};
