export default function Details({ product }) {
  return (
    <div>
      <h2 className="text-2xl font-bold">{product.title}</h2>
      <p className="mt-2">{product.short_description}</p>
      <img
        src={product.image_url}
        alt={product.title}
        className="mt-4 rounded-lg w-full object-cover"
      />
    </div>
  );
}
