import { Link } from "react-router-dom";
import { paths } from "../../../config/paths";

type NoteCardProps = {
    id: number;
    title?: string;
    content?: string;
  };
  
  function NoteCard({id, title, content }: NoteCardProps) {
    return (
      <Link to={paths.app.note.getHref(id)} className={`rounded-xl p-4 flex flex-col gap-2 w-full bg-gray-50`}>
        <input
          type="text"
          value={title}
          className="bg-transparent font-semibold text-lg"
        />
        <textarea
          value={content}
          rows={2}
          className="resize-none overflow-hidden text-ellipsis text-[10px] font-normal"
        />
      </Link>
    );
  }
  
  export default NoteCard;
  