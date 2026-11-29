
import React, { useState } from "react";
import "../styles/burning-house.css";

// Bedroom images
import background from "../images/burning-house-ui/background.png";
import bed from "../images/burning-house-ui/bed.png";
import bookshelf from "../images/burning-house-ui/bookshelf.png";
import bulletinboard from "../images/burning-house-ui/bulletinboard.png";
import boardabovebed from "../images/burning-house-ui/boardabovebed.png";
import desk from "../images/burning-house-ui/desk.png";
import deskchair from "../images/burning-house-ui/deskchair.png";
import laptop from "../images/burning-house-ui/laptop.png";
import lamp from "../images/burning-house-ui/lamp.png";
import camera from "../images/burning-house-ui/camera.png";
import teddybear from "../images/burning-house-ui/teddybear.png";
import trophy1 from "../images/burning-house-ui/trophy1.png";
import trophy2 from "../images/burning-house-ui/trophy2.png";
import blanket from "../images/burning-house-ui/blanket.png";
import pillowpet from "../images/burning-house-ui/pillowpet.png";
import phone from "../images/burning-house-ui/phone.png";
import guitar from "../images/burning-house-ui/guitar.png";
import poster from "../images/burning-house-ui/poster.png";
import documents from "../images/burning-house-ui/documents.png";
import epipen from "../images/burning-house-ui/epipen.png";
import shoes from "../images/burning-house-ui/shoes.png";
import turtle from "../images/burning-house-ui/turtle.png";
import wallet from "../images/burning-house-ui/wallet.png";

// Temporary example responses
// Replace these with actual media team responses later.
const objectResponses = {
  Bed: [
    {
      object: "Baby Blankets",
      response:
        "They were not only mine but also my siblings baby blankets, lots of sentimental value",
      name: "Anonymous"
    }
  ],

  Bookshelf: [
    {
      object: "Journal",
      response:
        "I've been journaling for the past year, and it's become something super important to me.",
      name: "Anonymous"
    },
    {
      object: "Journals and Old Letters",
      response:
        "These hold my favorite memories and remind me of everywhere I’ve been and my favorite people.",
      name: "Anonymous"
    },
    {
      object: "Scrapbooks",
      response:
        "They contain all of my memories for the past 3 years - a lot of ones that ive forgotten. I wouldn't want to leave that behind.",
      name: "Anonymous"
    }
  ],

  Desk: [
    {
      object: "Folder of Documents",
      response:
        "Inside the folder, there are all sorts of important docs.",
      name: "Anonymous"
    },
    {
      object: "Travel Souvenir Magnet Board",
      response:
        "My magnet board is my reminder of all of the amazing things I have gotten to experience over the years.",
      name: "Anonymous"
    }
  ],

  Computer: [
    {
      object: "Laptop",
      response: "A lot of my life is on my laptop!",
      name: "Anonymous"
    },
    {
      object: "Laptop",
      response: "my life runs on this",
      name: "Anonymous"
    },
    {
      object: "Electronics",
      response: "Because it’s the most expensive",
      name: "Anonymous"
    },
    {
      object: "Wallet and Computer",
      response:
        "My wallet because my id and bank card is in it and then my computer because i feel like that’s the most valuable item i own",
      name: "Anonymous"
    }
  ],

  "Teddy Bear": [
    {
      object: "Stuffed Bear Named Baby",
      response:
        "I’ve had the bear since I was 2, and it’s from my late great grandpa who was the closest to being my grandpa",
      name: "Anonymous"
    },
    {
      object: "Childhood Stuffed Animal",
      response:
        "The sentimental value",
      name: "Anonymous"
    },
    {
      object: "Childhood Stuffed Animal",
      response:
        "Both really important things to me with a ton of sentimental value",
      name: "Anonymous"
    },
    {
      object: "Stuffed Animal Sammy",
      response:
        "He’s my most important possession",
      name: "Leah Injaty"
    }
  ]
};

const BurningHouse = () => {
  const [selectedObject, setSelectedObject] = useState(null);
  const [currentResponse, setCurrentResponse] = useState(0);

  // Open popup for the selected object
  const openPopup = (objectName) => {
    setSelectedObject(objectName);
    setCurrentResponse(0);
  };

  // Close popup
  const closePopup = () => {
    setSelectedObject(null);
    setCurrentResponse(0);
  };

  // Move to the next response
  const nextResponse = () => {
    const responses = objectResponses[selectedObject] || [];

    if (responses.length === 0) return;

    setCurrentResponse((prev) =>
      (prev + 1) % responses.length
    );
  };

  // Move to the previous response
  const previousResponse = () => {
    const responses = objectResponses[selectedObject] || [];

    if (responses.length === 0) return;

    setCurrentResponse((prev) =>
      (prev - 1 + responses.length) % responses.length
    );
  };

  // Responses for the currently selected object
  const selectedResponses = selectedObject
    ? objectResponses[selectedObject] || []
    : [];

  return (
    <main className="burning-house">
      <div className="bedroom-container">

        {/* Bedroom background */}
        <img
          src={background}
          alt="Bedroom background"
          className="bedroom-background"
        />

        {/* Wall decorations */}
        <img
          src={boardabovebed}
          alt=""
          className="room-object room-window"
        />

        <img
          src={bulletinboard}
          alt=""
          className="room-object room-bulletinboard"
        />

        {/* Bed */}
        <button
          type="button"
          className="room-object room-bed"
          onClick={() => openPopup("Bed")}
          aria-label="View bed responses"
        >
          <img src={bed} alt="" />
        </button>

        {/* Bookshelf */}
        <button
          type="button"
          className="room-object room-bookshelf"
          onClick={() => openPopup("Bookshelf")}
          aria-label="View bookshelf responses"
        >
          <img src={bookshelf} alt="" />
        </button>

        {/* Desk */}
        <button
          type="button"
          className="room-object room-desk"
          onClick={() => openPopup("Desk")}
          aria-label="View desk responses"
        >
          <img src={desk} alt="" />
        </button>

        {/* Laptop */}
        <button
          type="button"
          className="room-object room-laptop"
          onClick={() => openPopup("Computer")}
          aria-label="View computer responses"
        >
          <img src={laptop} alt="" />
        </button>

        {/* Desk chair */}
        <button
          type="button"
          className="room-object room-chair"
          onClick={() => openPopup("Chair")}
          aria-label="View chair responses"
        >
          <img src={deskchair} alt="" />
        </button>

        {/* Lamp */}
        <button
          type="button"
          className="room-object room-lamp"
          onClick={() => openPopup("Lamp")}
          aria-label="View lamp responses"
        >
          <img src={lamp} alt="" />
        </button>

        {/* Teddy bear */}
        <button
          type="button"
          className="room-object room-teddy"
          onClick={() => openPopup("Teddy Bear")}
          aria-label="View teddy bear responses"
        >
          <img src={teddybear} alt="" />
        </button>

        {/* Camera */}
        <button
          type="button"
          className="room-object room-camera"
          onClick={() => openPopup("Camera")}
          aria-label="View camera responses"
        >
          <img src={camera} alt="" />
        </button>

        {/* First trophy */}
        <button
          type="button"
          className="room-object room-trophy1"
          onClick={() => openPopup("Trophy")}
          aria-label="View trophy responses"
        >
          <img src={trophy1} alt="" />
        </button>

        {/* Second trophy */}
        <button
          type="button"
          className="room-object room-trophy2"
          onClick={() => openPopup("Trophy")}
          aria-label="View trophy responses"
        >
          <img src={trophy2} alt="" />
        </button>

        {/* NEW BURNING HOUSE OBJECTS */}

<button
  type="button"
  className="room-object room-blanket"
  onClick={() => openPopup("Blanket")}
>
  <img src={blanket} alt="Blanket" />
</button>

<button
  type="button"
  className="room-object room-pillowpet"
  onClick={() => openPopup("Teddy Bear")}
>
  <img src={pillowpet} alt="Pillow pet" />
</button>

<button
  type="button"
  className="room-object room-phone"
  onClick={() => openPopup("Phone")}
>
  <img src={phone} alt="Phone" />
</button>

<button
  type="button"
  className="room-object room-wallet"
  onClick={() => openPopup("Wallet")}
>
  <img src={wallet} alt="Wallet" />
</button>

<button
  type="button"
  className="room-object room-documents"
  onClick={() => openPopup("Desk")}
>
  <img src={documents} alt="Documents" />
</button>

<button
  type="button"
  className="room-object room-guitar"
  onClick={() => openPopup("Guitar")}
>
  <img src={guitar} alt="Guitar" />
</button>

<button
  type="button"
  className="room-object room-turtle"
  onClick={() => openPopup("Turtle")}
>
  <img src={turtle} alt="Toy turtle" />
</button>

<button
  type="button"
  className="room-object room-shoes"
  onClick={() => openPopup("Shoes")}
>
  <img src={shoes} alt="Shoes" />
</button>

<button
  type="button"
  className="room-object room-epipen"
  onClick={() => openPopup("EpiPen")}
>
  <img src={epipen} alt="EpiPen" />
</button>

<button
  type="button"
  className="room-object room-poster"
  onClick={() => openPopup("Poster")}
>
  <img src={poster} alt="Travel poster" />
</button>

        {/* Interactive popup */}
        {selectedObject && selectedResponses.length > 0 && (
          <div
            className="item-popup"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedObject} responses`}
          >
            {/* Close button */}
            <button
              type="button"
              className="popup-close"
              aria-label="Close popup"
              onClick={closePopup}
            >
              ×
            </button>

            {/* Object title */}
            <h2>{selectedObject}</h2>

            {/* Current response */}
            <div className="popup-response">
              <h3>{selectedResponses[currentResponse].object}</h3>
              <p>{selectedResponses[currentResponse].response}</p>
              <p className="response-author">
                — {selectedResponses[currentResponse].name}
              </p>
            </div>

            {/* Response navigation */}
            <div className="popup-navigation">

              <button
                type="button"
                aria-label="Previous response"
                onClick={previousResponse}
              >
                &#10094;
              </button>

              <span>
                {currentResponse + 1} / {selectedResponses.length}
              </span>

              <button
                type="button"
                aria-label="Next response"
                onClick={nextResponse}
              >
                &#10095;
              </button>

            </div>

            {/* Response count */}
            <p className="response-count">
              {selectedResponses.length} example responses
            </p>

          </div>
        )}

      </div>
    </main>
  );
};

export default BurningHouse;
