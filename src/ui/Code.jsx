import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faClipboard } from "@fortawesome/free-solid-svg-icons";
import { PrismAsyncLight as SyntaxHighlighter } from "react-syntax-highlighter";
import {
  oneDark,
  // nightOwl,
  // atomDark,
} from "react-syntax-highlighter/dist/esm/styles/prism";

export default function Code() {
  const codeString = `import { useState, useRef } from "react";
  import { PrismAsyncLight as SyntaxHighlighter } from "react-syntax-highlighter";
  import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
  
  function Contact() {
    const [copy, setCopy] = useState(false);
    const ref = useRef(null);
  
    return (
      <SyntaxHighlighter language="jsx" style={oneDark} showLineNumbers>
        <p className='text-center font-semibold'>
          What's next? I'm always open to new opportunities and
          collaborations. Feel free to reach out to me if you're
          looking for a developer, have a query, or simply want
          to connect, with any questions or project inquiries.
        </p>
      </SyntaxHighlighter>
    )
  }
  
  export default Contact;`;

  const [copy, setCopy] = useState(false);

  return (
    <div className="min-w-[25rem] max-w-2xl overflow-hidden rounded-md bg-[#3c3c3c]">
      <div className="flex items-center justify-between px-5 py-1 text-sm text-gray-400">
        <p>Contact.jsx</p>
        {!copy ? (
          <button
            className="flex items-center gap-1"
            onClick={() => {
              navigator.clipboard.writeText(codeString);
              setCopy(true);
              setTimeout(() => {
                setCopy(false);
              }, 3000);
            }}
          >
            <FontAwesomeIcon icon={faClipboard} />
            Copy Code
          </button>
        ) : (
          <button className="flex items-center gap-1">
            <FontAwesomeIcon icon={faCheck} color="#4ade80" />
            Copied
          </button>
        )}
      </div>
      <SyntaxHighlighter
        language="jsx"
        style={oneDark}
        showLineNumbers
        wrapLongLines
      >
        {codeString}
      </SyntaxHighlighter>
    </div>
  );
  // };
}
