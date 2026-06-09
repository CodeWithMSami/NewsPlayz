import React, { Component } from "react";
import NewsItems from "./NewsItems";
import Spinner from "./Spinner";
import LoadingBar from "react-top-loading-bar";
import InfiniteScroll from "react-infinite-scroll-component";

export default class News extends Component {
  constructor() {
    super();
    this.state = {
      articles: [],
      loading: false,
      page: 1,
      totalResults: 0,
      progress: 0,
    };
  }

  fetchData = async () => {
    const nextPage = this.state.page + 1;

    this.setState({ loading: true, progress: 0 });

    try {
      const url = `https://newsapi.org/v2/top-headlines?country=us&category=${this.props.category}&apiKey=${this.props.apikey}&pageSize=${this.props.pagesize}&page=${nextPage}`;
      const response = await fetch(url);
      this.setState({ progress: 30 });

      const new_data = await response.json();
      this.setState({ progress: 70 });

      this.setState((prevState) => ({
        articles: prevState.articles.concat(new_data.articles || []),
        totalResults: new_data.totalResults,
        page: nextPage,
        loading: false,
        progress: 100,
      }));
    } catch (error) {
      console.error("Error fetching more news:", error);
      this.setState({ loading: false, progress: 100 });
    }
  };

  componentDidMount = async () => {
    this.setState({ loading: true, progress: 0 });

    try {
      const url = `https://newsapi.org/v2/top-headlines?country=us&category=${this.props.category}&apiKey=${this.props.apikey}&pageSize=${this.props.pagesize}&page=${this.state.page}`;
      const response = await fetch(url);
      this.setState({ progress: 30 });

      const new_data = await response.json();
      this.setState({ progress: 70 });

      this.setState({
        articles: new_data.articles || [],
        totalResults: new_data.totalResults,
        loading: false,
        progress: 100,
      });
    } catch (error) {
      console.error("Error fetching news:", error);
      this.setState({ loading: false, progress: 100 });
    }
  };

  render() {
    return (
      <>
        <style>
          {`
            .infinite-scroll-component {
              overflow: visible !important;
              height: auto !important;
            }
          `}
        </style>

        <LoadingBar
          color="#f11946"
          progress={this.state.progress}
          onLoaderFinished={() => this.setState({ progress: 0 })}
        />

        <h1 className="my-4 text-black">NewsPlayz - Top Headlines</h1>

        <div className="container">
          <InfiniteScroll
            dataLength={this.state.articles.length}
            next={this.fetchData}
            hasMore={
              this.state.page <
              Math.ceil(this.state.totalResults / this.props.pagesize)
            }
            loader={<Spinner />}
          >
            <div className="row">
              {this.state.articles?.map((element) => (
                <div className="col-md-4" key={element.url}>
                  <NewsItems
                    title={element.title}
                    author={element.author}
                    publishedAt={element.publishedAt}
                    description={element.description}
                    url={element.url}
                    urlToImage={element.urlToImage}
                  />
                </div>
              ))}
            </div>
          </InfiniteScroll>
        </div>
      </>
    );
  }
}