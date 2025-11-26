import Button from "./Button";
import ImagePreview from "./ImagePreview";

const ListingCard = ({ imagePath, title, description, onRowClick, rightContent }) => {
    return (
        <div 
            className="w-full p-5 flex justify-between rounded-lg border border-[#d7d5e2] hover:bg-(--input-bg) gap-5 cursor-pointer" 
            onClick={onRowClick}
        >
            <div>
                <ImagePreview imagePath={imagePath || "/noimage/noimage.jpeg"} displayType="normal" size="lg" />
            </div>
            
            {/* Right side content - render whatever is passed from parent */}
            <div className="flex flex-col gap-5 flex-1">
                {rightContent}
            </div>
        </div>
    );
};

export default ListingCard;