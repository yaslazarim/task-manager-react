function TasksListButtons(props) {
  return (
    <button {...props} className="bg-pink-500 text-white p-2 rounded-md">
      {props.children}
    </button>
  );
}

export default TasksListButtons;
