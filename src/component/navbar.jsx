import React, { } from "react";
import {
  faCartArrowDown,
  // faFaceSmile,
  faHouse,
  faListSquares,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Container, Nav, Navbar } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom"; // cuma nambah ini
import { useCart } from "../context/CartContext";

const Icon = ({ name }) => {
  if (name === "home") return <FontAwesomeIcon icon={faHouse} />;
  if (name === "menu") return <FontAwesomeIcon icon={faListSquares} className="mr-2" />;
  // if (name === "profile") return <FontAwesomeIcon icon={faFaceSmile} className="mr-2" />;
};

const NavBar = () => {
  const location = useLocation(); // cuma nambah ini
  const activeKey = location.pathname; // ganti dari useState ke path asli
  const { totalItems } = useCart(); // nambah ini buat nampilin jumlah item di keranjang

  const boldNavStyle = {
    fontWeight: "bold",
  };

  return (
    <div>
      <Navbar style={{ backgroundColor: "rgb(28, 162, 184)" }} expand="lg">
        <Container>
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav
              className="me-auto my-2 my-lg-0"
              style={{ maxHeight: "100px" }}
            >
              <Nav.Link
                eventKey="/"
                as={Link}
                to="/"
                style={activeKey === "/" ? boldNavStyle : {}} // ini doang yg diubah logikanya
              >
                <Icon name="home" /> Home{" "}
              </Nav.Link>
              <Nav.Link
                eventKey="/menu"
                as={Link}
                to="/menu"
                style={activeKey === "/menu" ? boldNavStyle : {}}
              >
                <Icon name="menu" /> Menu
              </Nav.Link>
              {/* <Nav.Link
                eventKey="/account"
                as={Link}
                to="/account"
                style={activeKey === "/account" ? boldNavStyle : {}}
              >
                <Icon name="profile" /> Profil
              </Nav.Link> */}
            </Nav>
          </Navbar.Collapse>
          <Navbar.Brand
            style={{ fontFamily: "Condiment", fontSize: 35, marginRight: 450 }}
            to="/"
          >
            BashoFashion
          </Navbar.Brand>
          <Nav>
            <Nav.Link
              eventKey="/cart"
              as={Link}
              to="/cart"
              style={activeKey === "/cart" ? boldNavStyle : {}}
            >
              Keranjang <FontAwesomeIcon icon={faCartArrowDown} /> {totalItems > 0 && <span className="badge bg-danger">{totalItems}</span>}
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    </div>
  );
};

export default NavBar;