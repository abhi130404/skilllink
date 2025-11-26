const Card = ({ imagePath, title, description,onClick,titleClass }) => {
  return (
    <div
      onClick={onClick}
      className="flex flex-col transition-transform transform hover:scale-105 hover:shadow-lg hover:bg-gray-50 rounded-lg duration-300 p-2 cursor-pointer"
    >
      {/* Image */}
      <div className="rounded-lg h-[140px] w-full overflow-hidden">
        <img
          src={imagePath ? imagePath : "/noimage/noimage.jpeg"}
          alt={title || "img not available"}
          className="object-cover h-full w-full rounded-lg transition-transform duration-300 hover:scale-110"
        />
      </div>

      {/* Text Content */}
      <div className="mt-2 flex-1 flex flex-col">
        {title && (
          <div className={`${titleClass ? titleClass :"text-medium"}`}>
            {title}
          </div>
        )}
        {description && (
          <div className="mt-1 text-gray-700 line-clamp-3">
            {description}
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
