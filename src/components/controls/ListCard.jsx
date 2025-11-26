import Button from "./Button";
import ImagePreview from "./ImagePreview";

const ListCard=({imagePath,title,description,onRowClick})=>{
    return(
        <div className="w-full p-5 flex justify-between rounded-lg border border-[#d7d5e2] hover:bg-(--input-bg) gap-5 cursor-pointer" onClick={onRowClick}>
         <div className="flex flex-col gap-5">
             <div className="flex flex-col gap-1">
  <div className="text-medium">{title}</div>
             <div className="text-(--text-gray)">{description}</div>
            </div>
          
             <Button type="secondary">View Profile</Button>

         </div>
         <div>
<ImagePreview imagePath={imagePath} displayType="normal" size="lg"/>
         </div>
        </div>
    )
}
export default ListCard;