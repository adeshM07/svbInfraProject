// Delivery options are added to the URL; the stored video is not changed.
// f_auto picks a format the browser supports, q_auto reduces the file size.
export const optimizedVideo = (url: string) =>
  url.replace("/video/upload/", "/video/upload/f_auto,q_auto/");

// First frame of the video, shown while it loads.
export const videoPoster = (url: string) =>
  url
    .replace("/video/upload/", "/video/upload/so_0,f_auto,q_auto/")
    .replace(/\.[a-z0-9]+$/i, ".jpg");
