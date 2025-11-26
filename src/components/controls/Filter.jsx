import CollapsableBox from "./CollapsableBox";

const Filter = ({ title, filters }) => {
  return (
    <div>
      {title && <div className="text-large mb-2">{title}</div>}
      
      <div className="mt-5 flex flex-col space-y-5">
        {filters.map((filter, index) => (
          <CollapsableBox
            title={filter.title}
            description={filter.description}
          />
        ))}
      </div>
    </div>
  );
};

export default Filter;
