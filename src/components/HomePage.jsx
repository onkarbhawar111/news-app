import axios from "axios";
import { useEffect, useState } from "react";
import NewsCard from "./NewsCard";

const HomePage = ({category}) => {
  const [articles, setArticles] = useState([]);
  const [totalPages, setTotalPages] = useState(0)
   const pageSize = 10;
  const [page, setPage] = useState(1);
  // const totalPages = Math.ceil(articles.length / pageSize)

  // const selectedArticles = articles.slice(startIndex, startIndex + pageSize)
  useEffect(() => {
    async function fetchData() {
      const result = await axios.get(
        `https://newsapi.org/v2/top-headlines?country=us&apiKey=e2c9cb87e5854849a3b4bc8f391e8faf&pageSize=${pageSize}&page=${page}&category=${category}`,
      );
      setArticles(result.data.articles);
      setTotalPages(result.data.articles.length)
    }

    fetchData();
  }, [page, pageSize, category]);

  return (
    <div>
      {/* PAGINATION */}
      <div class="btn-group" role="group" aria-label="Basic example">
        <button disabled={page <= 1} onClick={()=>setPage(page-1)} type="button" class="btn btn-primary">Prev</button>
        <button type="button" class="btn btn-primary">Page: {page}</button>
        <button disabled={page >= totalPages} onClick={()=>setPage(page+1)} type="button" class="btn btn-primary">Next</button>
      </div>

      {articles.map((article, index) => {
        return (
          <NewsCard
            key={index}
            title={article?.title}
            url={article?.url}
            urlToImage={article?.urlToImage}
            description={article?.description}
          />
        );
      })}
    </div>
  );
};

export default HomePage;
