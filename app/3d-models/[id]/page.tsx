import { getModelsById } from "@/app/lib/models";

type PostDetailsProps = {
  params: {
    id: string;
  };
};

export default async function PostDetails({ params }: PostDetailsProps) {
  const { id } = params; // ✅ no 'await' needed
  const model = await getModelsById(id);

  return (
    <div
      className="overflow-hidden transition-shadow bg-white rounded-lg shadow-md hover:shadow-lg py-10"
      role="article"
    >
        <div className="flex justify-between mb-2 ">
          <h2
            id={`model-${model.id}-title`}
            className="text-xl font-semibold text-gray-800 line-clamp-2"
          >
            {model.name}
          </h2>
        </div>

        <p className="text-gray-800 text-sm line-clamp-2 min-h-[2.5rem] leading-[1.25rem]">
          {model.description}
        </p>

        <div className="mt-2">
          <p className="text-sm font-medium text-gray-700">
            Category: {model.category}
          </p>
        </div>

        <div
          className="flex items-center mt-2 text-gray-600"
          aria-label={`${model.likes} likes`}
        >
          <span>❤️ {model.likes}</span>
        </div>
    </div>
  );
}
