import { memo } from "react";

type ChildProps = {
  onClick: () => void;
};

const ChildMemo = memo(({ onClick }: ChildProps) => {
  console.log("Child", "render");
  return (
    <div>
      <button
        onClick={onClick}
        className="px-5 py-2 bg-red-500 rounded-2xl text-white font-bold cursor-pointer"
      >
        Count from child
      </button>
    </div>
  );
});

export default ChildMemo;
