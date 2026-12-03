export function CarGallery({
  imageUrls,
  alt,
}: {
  imageUrls: string[];
  alt: string;
}) {
  return (
    <div aria-label={`${alt} images`}>
      {imageUrls.map((imageUrl) => (
        // External image hosts will be configured when storage is selected.
        // eslint-disable-next-line @next/next/no-img-element
        <img key={imageUrl} src={imageUrl} alt={alt} />
      ))}
    </div>
  );
}
