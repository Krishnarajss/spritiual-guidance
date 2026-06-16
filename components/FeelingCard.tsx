type FeelingCardProps = {
  title: string;
};

export default function FeelingCard({
  title,
}: FeelingCardProps) {
  return (
    <div
      className="
      bg-white
      rounded-2xl
      p-6
      shadow-md
      hover:shadow-xl
      hover:-translate-y-1
      transition-all
      duration-300
      cursor-pointer
      border
      border-gray-100
      "
    >
      <h2 className="text-lg font-semibold text-gray-800">
        {title}
      </h2>

      <p className="text-sm text-gray-500 mt-2">
        Explore spiritual guidance and resources.
      </p>
    </div>
  );
}