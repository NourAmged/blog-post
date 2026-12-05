import "./Sidebar.css";

function Sidebar() {
  return (
    <>
      <aside>
        <form action="POST">
              <label htmlFor="search">Search:</label><br />
              <input type="text" id="search" name="search" />
        </form>
      </aside>
    </>
  );
}

export default Sidebar;
