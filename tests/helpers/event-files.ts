import { getImageRepositories } from "@/utils/images";

export const eventFiles = () => ({
  avatars: getImageRepositories().avatars,
  locationImages: getImageRepositories().locations,
});
