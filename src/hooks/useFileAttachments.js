import { useRef, useState } from "react";

export function useFileAttachments() {
  const [files, setFiles] = useState([]);
  const inputRef = useRef(null);

  const openPicker = () => inputRef.current?.click();

  const onFiles = (e) => {
    const names = Array.from(e.target.files || []).map((f) => f.name);
    setFiles((prev) => [...prev, ...names]);
  };

  return { files, inputRef, openPicker, onFiles };
}
