import React from "react";

export default function LeftSection({
  imageURL,
  productName,
  description,
  tryDemo,
  learnMore,
  googlePlay,
  appleStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row ">
        <div className="col-4 ">
          <img src={imageURL} />
        </div>
        <div className="col-2"></div>
        <div className="col-6 p-5 mt-5">
          <h1> {productName}</h1>
          <p>{description}</p>

          <div>
            <a href={tryDemo}>TryDemo</a>
            <a href={learnMore} style={{ marginLeft: "50px" }}>
              Learn More
            </a>
          </div>
          <div className="mt-3">
            <a href={googlePlay}>
              <img src="media\images\googlePlayBadge.svg" />
            </a>
            <a href={appleStore}>
              <img src="media\images\appstoreBadge.svg" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
