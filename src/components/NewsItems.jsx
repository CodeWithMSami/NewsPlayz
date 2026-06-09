import React, { Component } from "react";

export default class NewsItems extends Component {
  render() {
    const {
      title,
      description,
      url,
      urlToImage,
      author,
      publishedAt,
    } = this.props;

    return (
      <div className="card">
        <img
          src={
            urlToImage
              ? urlToImage
              : "https://s3.amazonaws.com/thumbnails.thecrimson.com/photos/2024/05/31/092746_1372020.jpeg.2000x1333_q95_crop-smart_upscale.jpg"
          }
          className="card-img-top"
          alt="News"
        />

        <div className="card-body">
          <h5 className="card-title">{title}</h5>

          <p className="card-text">
            {description ? description : "Description not available"}
          </p>

          <p className="card-text text-end">
            <small className="text-body-secondary">
              By {author ? author : "Unknown"}
            </small>
          </p>

          <p className="card-text text-end">
            <small className="text-body-secondary">
              At {publishedAt ? new Date(publishedAt).toGMTString() : "Unknown"}
            </small>
          </p>

          <a href={url} target="_blank" rel="noreferrer" className="btn btn-primary">
            View more...
          </a>
        </div>
      </div>
    );
  }
}