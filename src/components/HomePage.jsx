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
      // ✅ After
      const result = await axios.get(
        `/api/news?category=${category}&page=${page}&pageSize=${pageSize}`
      );
      console.log("API Response:", result.data); // 👈 Add this
          // ✅ After
    setArticles(result.data.articles || []);
    setTotalPages(Math.ceil((result.data.totalResults || 0) / pageSize));
    }

    fetchData();
  }, [page, pageSize, category]);

  useEffect(() => {
    setPage(1);
  }, [category]);

  return (
    <div>
      {/* PAGINATION */}
      <div className="btn-group" role="group" aria-label="Basic example">
        <button disabled={page <= 1} onClick={()=>setPage(page-1)} type="button" className="btn btn-primary">Prev</button>
        <button type="button" className="btn btn-primary">Page: {page}</button>
        <button disabled={page >= totalPages} onClick={()=>setPage(page+1)} type="button" className="btn btn-primary">Next</button>
      </div>

      {(articles || []).map((article, index) => {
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
