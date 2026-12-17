import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router";
import { BASE_URL } from "../utils/constand";

const Dashbord = () => {
  const user = useSelector((state) => state.user);
  // null = still loading, "error" = request failed
  const [counts, setCounts] = useState({
    connections: null,
    requests: null,
    suggestions: null,
  });

  useEffect(() => {
    const get = (path) =>
      axios.get(BASE_URL + path, { withCredentials: true });

    Promise.allSettled([
      get("/user/connections"),
      get("/user/request/recevied"),
      get("/feed"),
    ]).then(([connections, requests, feed]) => {
      const size = (result, pick) =>
        result.status === "fulfilled" ? pick(result.value.data).length : "error";
      setCounts({
        connections: size(connections, (d) => d.data),
        requests: size(requests, (d) => d.data),
        suggestions: size(feed, (d) => d),
      });
    });
  }, []);

  const show = (value) =>
    value === null ? (
      <span className="loading loading-dots loading-sm" />
    ) : value === "error" ? (
      "–"
    ) : (
      value
    );

  const cards = [
    { title: "Connections", value: counts.connections, to: "/connections" },
    { title: "Pending requests", value: counts.requests, to: "/requests" },
    { title: "New suggestions", value: counts.suggestions, to: "/" },
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold">
        Welcome back{user?.firstName ? `, ${user.firstName}` : ""}
      </h1>
      {Object.values(counts).includes("error") && (
        <p className="text-error text-sm mt-4">
          Some numbers couldn't be loaded and show "–". Refresh to try again.
        </p>
      )}
      <div className="stats stats-vertical sm:stats-horizontal shadow mt-6 w-full bg-base-300">
        {cards.map((card) => (
          <Link
            key={card.title}
            to={card.to}
            className="stat hover:bg-base-200"
          >
            <div className="stat-title">{card.title}</div>
            <div className="stat-value">{show(card.value)}</div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashbord;
