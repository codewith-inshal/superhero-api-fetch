import React, { useState, useEffect, useMemo } from "react";
import { Button, Card, Form } from "react-bootstrap";

const accessToken = "93805e3aeecf892ff5e69f8ea5f86687";
const baseUrl = `https://superheroapi.com/api.php/${accessToken}`;

function SuperheroApi() {
  const [allHeroes, setAllHeroes] = useState([]);
  const [displayHeroes, setDisplayHeroes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch all heroes (1-731) and cache them
  async function fetchAllHeroes() {
    setLoading(true);
    const heroes = [];
    for (let id = 1; id <= 731; id++) {
      try {
        const res = await fetch(`${baseUrl}/${id}`);
        const data = await res.json();
        if (data.response === "success") {
          heroes.push(data);
        }
      } catch (error) {
        console.error(`Error fetching hero ${id}:`, error);
      }
    }
    setAllHeroes(heroes);
    setDisplayHeroes(heroes.slice(0, 20)); // Show first 20 by default
    setLoading(false);
  }

  useEffect(() => {
    fetchAllHeroes();
  }, []);

  // Filter all heroes by search term
  const filteredHeroes = useMemo(() => {
    return allHeroes.filter((hero) =>
      hero.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [allHeroes, searchTerm]);

  // If search term is empty, show first 20 heroes
  const heroesToDisplay = searchTerm ? filteredHeroes : displayHeroes;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">
        Superhero API
      </h1>

      {/* Search Bar */}
      <Form className="max-w-2xl mx-auto mb-8">
        <Form.Control
          type="text"
          placeholder="Search for a superhero..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="rounded-xl py-2 px-4 shadow-sm"
        />
      </Form>

      {loading ? (
        <div className="text-center text-xl text-gray-600">
          Loading superheroes...
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {heroesToDisplay.map((hero) => (
            <Card
              key={hero.id}
              className="border-0 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 rounded-3xl overflow-hidden bg-white"
            >
              <Card.Img
                variant="top"
                src={hero.image.url}
                className="h-56 object-cover"
              />
              <Card.Body className="flex flex-col">
                <Card.Title className="text-xl font-semibold text-gray-800 mb-2">
                  {hero.name}
                </Card.Title>
                <Card.Text className="text-gray-600 text-sm grow">
                  <div>
                    <strong>Publisher:</strong> {hero.biography.publisher}
                  </div>
                  <div>
                    <strong>Full Name:</strong> {hero.biography["full-name"]}
                  </div>
                  <div>
                    <strong>Alignment:</strong> {hero.biography.alignment}
                  </div>
                </Card.Text>
                <Button
                  variant="primary"
                  className="mt-4 w-full rounded-xl font-semibold py-2"
                >
                  View Details
                </Button>
              </Card.Body>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default SuperheroApi;
