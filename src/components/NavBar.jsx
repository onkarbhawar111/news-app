import React from "react";

const NavBar = ({setCategory}) => {
  
  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary" data-bs-theme="dark">
        <div className="container-fluid">
          <a className="navbar-brand fs-2" href="#">
            News <span className="text-info">App</span>
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav fs-4">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" onClick={()=>setCategory('general')}>
                  General
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" onClick={()=>setCategory('business')}>
                  Business
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" onClick={()=>setCategory('entertainment')}>
                  Entertainment
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" onClick={()=>setCategory('science')}>
                  Science
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" onClick={()=>setCategory('sports')}>
                  Sports
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default NavBar;
