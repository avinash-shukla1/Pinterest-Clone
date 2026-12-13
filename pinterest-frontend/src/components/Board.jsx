import { useState, useEffect, useRef } from "react";
import { Bookmark, Search, X } from "lucide-react";
import { api, examples, visiblePins, read, persist } from "../ideas";

export default function Board({ savedOnly, user }) {
  const key = "pinboard.saved." + (user?._id || "guest");
  const [saved, setSaved] = useState(() => {
    const values = read(key, []);
    return Array.isArray(values) ? values : [];
  });
  const [live, setLive] = useState([]),
    [offline, setOffline] = useState(false);
  const [query, setQuery] = useState(""),
    [topic, setTopic] = useState("All"),
    [active, setActive] = useState(null);
  const viewer = useRef(null);
  useEffect(() => {
    const controller = new AbortController();
    api("pins", { signal: controller.signal })
      .then((items) => {
        if (Array.isArray(items)) setLive(items);
        else setOffline(true);
      })
      .catch(() => {
        if (!controller.signal.aborted) setOffline(true);
      });
    return () => controller.abort();
  }, []);
  const all = [...live, ...examples];
  const collection = savedOnly ? all.filter((p) => saved.includes(p._id)) : all;
  const topics = [
    ...new Set(["All", ...collection.map((p) => p.category || "Community")]),
  ];
  const visible = visiblePins(collection, query, topic);
  function bookmark(pin) {
    const on = saved.includes(pin._id);
    return (
      <button
        className="bookmark"
        aria-label={(on ? "Unsave " : "Save ") + pin.title}
        aria-pressed={on}
        onClick={() => {
          const next = on
            ? saved.filter((id) => id !== pin._id)
            : [...saved, pin._id];
          persist(key, next);
          setSaved(next);
        }}
      >
        <Bookmark size={18} fill={on ? "currentColor" : "none"} />
      </button>
    );
  }
  return (
    <main>
      <div className="tools">
        <h1>{savedOnly ? "Saved pins" : "Discover"}</h1>
        <label className="search">
          <Search size={20} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search ideas"
            placeholder="Search ideas, styles or creators"
          />
        </label>
      </div>
      <section className="topics" aria-label="Topics">
        {topics.map((t) => (
          <button
            key={t}
            onClick={() => setTopic(t)}
            aria-pressed={t === topic}
          >
            {t}
          </button>
        ))}
      </section>
      {offline && (
        <p role="status">
          Community pins are offline. You can still browse the sample
          collection.
        </p>
      )}
      {savedOnly && (
        <p>
          Saved in this browser{user ? " for @" + user.username : " as a guest"}
          .
        </p>
      )}
      <section className="board">
        {visible.map((pin) => (
          <article key={pin._id}>
            <button
              className="tile"
              onClick={() => {
                setActive(pin);
                viewer.current.showModal();
              }}
            >
              <img
                src={pin.image}
                alt=""
                style={pin.height ? { aspectRatio: 1 / pin.height } : undefined}
              />
              <strong>{pin.title}</strong>
              <span>{pin.user ? "@" + pin.user.username : pin.category}</span>
            </button>
            {bookmark(pin)}
          </article>
        ))}
      </section>
      {!visible.length && (
        <div className="empty">
          <h2>
            {savedOnly && !collection.length
              ? "No saved pins yet"
              : "No ideas found"}
          </h2>
          {savedOnly && !collection.length ? (
            <p>Use the bookmark on a pin to save it here.</p>
          ) : (
            <button
              onClick={() => {
                setQuery("");
                setTopic("All");
              }}
            >
              Reset filters
            </button>
          )}
        </div>
      )}
      <dialog ref={viewer} aria-label="Pin details">
        {active && (
          <>
            <button
              className="close"
              aria-label="Close"
              onClick={() => viewer.current.close()}
            >
              <X size={18} />
            </button>
            <img src={active.image} alt={active.title} />
            <section>
              <h2>{active.title}</h2>
              <p>{active.description || active.category}</p>
              {active.user && <p>@{active.user.username}</p>}
              {bookmark(active)}
            </section>
          </>
        )}
      </dialog>
    </main>
  );
}
