export default function Button(props) {
 return (
    <button
        className="bg-slate-400 p-2 rounded-md text-white hover:bg-slate-500" 
        {...props}
    >
        {props.children}
    </button>
  );
}