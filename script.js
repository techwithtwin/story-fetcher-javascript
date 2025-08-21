const button = document.querySelector("button");
const listElement = document.querySelector("ul");
const baseUrl = "https://hacker-news.firebaseio.com/v0";

button.addEventListener("click", fetchStories);

async function fetchStories() {
  console.log("fetching!");
  try {
    button.innerText = 'loading...'
    const res = await fetch(`${baseUrl}/topstories.json`);

    const data = await res.json();

    const storyFetcher = async (storyId) => {
      try {
        const storyRes = await fetch(`${baseUrl}/item/${storyId}.json`);

        const story = await storyRes.json();

        return {
          title: story.title,
          id: story.id,
        };
      } catch (error) {
        return null;
      }
    };

    const storyPromises = data.map((storyId) => {
      return storyFetcher(storyId);
    });

    const finalStories = await 
    Promise.all(storyPromises);

    button.innerText ='Fetch';

    let items = '';
    finalStories.forEach((story)=>{
        items += `<li>${story.title}</li>`
    })

    listElement.innerHTML = items;
  } catch (error) {}
}
