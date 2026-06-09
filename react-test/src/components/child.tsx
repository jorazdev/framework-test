type ChildProps = {
  onClick: () => void;
};

const Child = ({ onClick }: ChildProps) => {
  console.log("Child", "render");
  return (
    <div>
      <button
        onClick={onClick}
        className="px-5 py-2 bg-red-400 rounded-2xl text-white font-bold cursor-pointer hover:bg-red-600"
      >
        Count from child
      </button>
    </div>
  );
};

export default Child;
