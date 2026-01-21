import { PiPlus } from "react-icons/pi";
import Spinner from "../../../components/shared/UI/spinner/spinner";
import type { Note } from "../../../types/api";
import { useNote } from "../api/get-note";
import { BsThreeDots } from "react-icons/bs";
import { useEffect, useState, type KeyboardEvent, type ChangeEvent, useRef } from "react";
import { IoIosClose } from "react-icons/io";
import { type Tag } from "../../../types/api"
import { AiOutlineFontSize } from "react-icons/ai";
import { RxFontStyle } from "react-icons/rx";
import { MdFormatItalic } from "react-icons/md";
import { VscBold } from "react-icons/vsc";
import { CiImageOn } from "react-icons/ci";
import Button from "../../../components/shared/UI/Button";
import InputField from "../../../components/shared/UI/form/input-field";
import { CiUndo } from "react-icons/ci";
import { CiRedo } from "react-icons/ci";
import { HiUnderline } from "react-icons/hi2";
import { CiTextAlignCenter } from "react-icons/ci";
import { CiTextAlignRight } from "react-icons/ci";
import { CiTextAlignLeft } from "react-icons/ci";
import { LuArrowBigLeft } from "react-icons/lu";

interface NoteViewProps {
  noteId: string;
}

type ToolBarItem = {
  "name": string,
  "icon": React.ReactNode
}

type FileWithPreview = {
  file: File;
  preview: string;
}

const toolBarGroups = {
  groups: {
    action: [
      { name: 'undo', icon: <CiUndo /> },
      { name: 'redo', icon: <CiRedo /> },
    ],
    textStyle: [
      { name: 'bold', icon: <VscBold /> },
      { name: 'italic', icon: <MdFormatItalic /> },
      { name: 'under-line', icon: <HiUnderline /> },
    ],
    textFormat: [
      { name: 'font-style', icon: <RxFontStyle /> },
      { name: 'font-size', icon: <AiOutlineFontSize /> },
    ],
    alignment: [
      { name: 'justifyLeft', icon: <CiTextAlignLeft /> },
      { name: 'justifyCenter', icon: <CiTextAlignCenter /> },
      { name: 'justifyRight', icon: <CiTextAlignRight /> },
    ],
    media: [
      { name: 'image', icon: <CiImageOn /> }
    ]
  }
}

function NoteView({ noteId }: NoteViewProps) {
  const noteQuery = useNote(noteId);
  const [tags, setTags] = useState<Tag[]>([]);
  const [isAddingTag, setIsAddingTag] = useState(false);
  const [newTagName, setNewTagName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFiles, setSelectedFiles] = useState<FileWithPreview[]>();
  const contentEditableRef = useRef<HTMLDivElement>(null);

  if (noteQuery.isLoading) {
    return <Spinner />
  }

  useEffect(() => {
    if (noteQuery.data?.tags) {
      setTags(noteQuery.data.tags);
    }
  }, [noteQuery.data?.tags]);

  if (noteQuery.isLoading) {
    return <Spinner />
  }

  const note = noteQuery?.data;

  function handleRemoveTag(tagToRemove: Tag) {
    const filteredTags = tags.filter((tag) => {
      if (tag.id && tagToRemove.id) {
        return tag.id !== tagToRemove.id;
      }
      return tag.name !== tagToRemove.name;
    });
    setTags(filteredTags);
  }

  function handleTagInputChange(event: ChangeEvent<HTMLInputElement>): void {
    setNewTagName(event.target.value);
  }

  function addTag() {
    const newTag: Tag = {
      name: newTagName
    }
    setTags([...tags, newTag]);
    setNewTagName("");
    setIsAddingTag(false);
  }

  function handleTagInputKeyDown(event: KeyboardEvent<HTMLInputElement>): void {
    if (event.key == 'Enter') {
      addTag();
    } else if (event.key == 'Escape') {
      setNewTagName("");
      setIsAddingTag(false);
    }
  }


  function handleToolClick(name: string): void {
    switch (name) {
      case 'image':
        fileInputRef.current?.click();
        break;
      case 'bold':
        const selection = window.getSelection();
        const range = selection?.getRangeAt(0);
        const contents = range?.extractContents();
        const b = document.createElement('b');
        
        b.appendChild(contents);

        const textNode = document.createElement('textNode');
        b.parentNode?.appendChild(textNode);
        range?.insertNode(b);
        range?.setStartAfter(b);
        range?.setEndAfter(b);
        range?.collapse(false);

        selection?.removeAllRanges();
        selection?.collapseToEnd();
        // contentEditableRef.current?.focus();
        // document.execCommand('bold', false);
        break;
      case 'under-line':
        contentEditableRef.current?.focus();
        document.execCommand('underline', false);
        break;
      case 'italic':
        contentEditableRef.current?.focus();
        document.execCommand('italic', false);
        break;
      case 'undo':
        contentEditableRef.current?.focus();
        document.execCommand('undo', false);
        break;
      case 'redo':
        contentEditableRef.current?.focus();
        document.execCommand('redo', false);
        break;
      case 'justifyCenter':
        contentEditableRef.current?.focus();
        document.execCommand('justifyCenter', false);
        break;
      case 'justifyLeft':
        contentEditableRef.current?.focus();
        document.execCommand('justifyLeft', false);
        break;
      case 'justifyRight':
        contentEditableRef.current?.focus();
        document.execCommand('justifyRight', false);
        break;
    }
  }

  const onSelectFiles = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) {
      setSelectedFiles(undefined)
      return
    }
    let filesWithPreview = Array.from(e.target.files).map(file => {
      return { "file": file, "preview": URL.createObjectURL(file) };
    });

    setSelectedFiles(filesWithPreview);
  }

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="flex justify-between items-center p-4 border-b">
        <h1 className="text-xl font-semibold">{note?.title}</h1>
        <BsThreeDots className="cursor-pointer" />
      </div>
      <div className="flex flex-col gap-2 p-4 flex-1">
        <InputField label="Created By" name="createdBy" readOnly value="user">
        </InputField>
        <InputField label="Created At" name="createdAt" readOnly value={note?.createdAt}></InputField>
        <div className="flex gap-2">
          {tags.map((tag) => (
            <div className="p-2 bg-gray-200 flex bg-gray-300 py-2 px-1 rounded-sm justify-center items-center gap-1">
              <small>{tag.name}</small>
              <IoIosClose onClick={() => handleRemoveTag(tag)} />
            </div>))}{
            isAddingTag && <div>
              <input type="text"
                className="px-1 py-2"
                placeholder="Tag name.."
                onChange={handleTagInputChange}
                onKeyDown={handleTagInputKeyDown}
                onBlur={addTag}
              />
            </div>}{
            !isAddingTag && tags.length < 5 && <div className="flex gap-2 items-center py-2 px-1 rounded-sm bg-gray-300" onClick={() => setIsAddingTag(true)}>
              <PiPlus />
              Add new tag
            </div>}
        </div>
        <div className="flex py-2 gap-2 rounded-lg shadow-lg w-fit">
          {Object.entries(toolBarGroups.groups).map(([groupName, tools]) => (
            <div key={groupName} className="flex gap-1 border-r pr-2 last:border-r-0">
              {tools.map((tool) => (
                <Button
                  key={tool.name}
                  variant="secondary"
                  icon={tool.icon}
                  onClick={() => handleToolClick(tool.name)}
                  className="p-2"
                />
              ))}
            </div>
          ))}
        </div>
        <input type="file" ref={fileInputRef} className="hidden" name="browse" multiple accept="image/png, image/jpeg" onChange={onSelectFiles} />
        <div ref={contentEditableRef} contentEditable={true} className="flex flex-col outline outline-blue-300">
          {selectedFiles &&
            selectedFiles.map((obj) => {
              return (
                <img className="flex-1 w-24 h-24 object-contain" src={obj.preview} />
              )
            })}
        </div>
      </div>
    </div>

  );
}

export default NoteView;
