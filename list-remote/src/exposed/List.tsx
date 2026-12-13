import "../index.css";

import { ListItem } from "@/containers/ListItem";
import { Header } from "../containers";

const List = () => {
  const sampleMovieList = [
    {
      title: "Movie 1",
      cast: ["Actor 1", "Actor 2", "Actor 3"],
      directedBy: "Quentin Tarantino",
    },
    {
      title: "Movie 2",
      cast: ["Actor 1", "Actor 2", "Actor 3"],
      directedBy: "Martin Scorsese",
    },
    {
      title: "Movie 3",
      cast: ["Actor 1", "Actor 2", "Actor 3"],
      directedBy: "Christopher Nolan",
    },
    {
      title: "Movie 4",
      cast: ["Actor 1", "Actor 2", "Actor 3"],
      directedBy: "Peter Jackson",
    },
  ];
  return (
    <div className="flex flex-col gap-8">
      <Header />

      <div className="flex flex-col gap-4">
        {sampleMovieList.map((movie) => (
          <ListItem title={movie.title} />
        ))}
      </div>
    </div>
  );
};

export default List;
