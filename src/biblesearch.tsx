import { useState, } from "react";
import { Box, TextField, Button, Typography, Card, CardContent, CircularProgress, FormControl, InputLabel, Select, MenuItem} from "@mui/material";

type VerseData = {
  reference: string;
  text: string;
};

function BibleSearch() {
  const [verse, setVerse] = useState("");
  const [result, setResult] = useState<VerseData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [translation, setTranslation] = useState("kjv");


  const translations = [
    { label: "King James Version (KJV)", value: "kjv" },
    { label: "Word English Bible (WEB)", value: "web" },
    { label: "American Standard Versioon (ASv)", value: "asv" },
    { label: "Basic English Bible (BBE)", value: "bbe" },
  ];

  

  const fetchVerse = async (selectedTranslation = translation) => {
    if (!verse.trim()) {
      setError("Please enter a Bible verse");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(
        `https://bible-api.com/${encodeURIComponent(
          verse
        )}?translation=${selectedTranslation}`
      );

      const data = await response.json();

      if (data.error) {
        setError("Verse not found");
      } else {
        setResult({
          reference: data.reference,
          text: data.text,
        });
      }
    } catch {
      setError("Something went wrong; try again later");
    }

    setLoading(false);
  };

  return (
    
 <Box
  sx={{
    height: "100vh",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    p: 3,
    background:
      "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)",
  }}
>

        <Card sx={{ maxWidth: 600, width: "100%", p: 3 }}>
          <CardContent>
           
            <Box
            sx={{ display: "flex",
               justifyContent: "space-between",
               alignItems: "center",
                }}>
              <Typography variant="h4">
                Bible Verse Finder
              </Typography>
            
            </Box>

            
            <TextField
              fullWidth
              label="Enter Bible Verse"
              placeholder="e.g John 3:16"
              value={verse}
              onChange={(e) => setVerse(e.target.value)}
              sx={{ my: 2 }}
            />

           
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Translation</InputLabel>
              <Select
                value={translation}
                label="Translation"
                onChange={(e) => {
                  const newTranslation = e.target.value as string;
                  setTranslation(newTranslation);

                  if (verse.trim()) {
                    fetchVerse(newTranslation);
                  }
                }}
              >
                {translations.map((t) => (
                  <MenuItem key={t.value} value={t.value}>
                    {t.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            
            <Button
              fullWidth
              variant="contained"
              onClick={() => fetchVerse()}
            >
              Search
            </Button>

         
            {loading && (
             <Box sx={{ textAlign: "center", mt: 3 }}>
                <CircularProgress />
              </Box>
            )}

           
            {error && (
            <Typography color="error" sx={{ mt: 2 }}>
                {error}
              </Typography>
            )}

           
            {result && (
              <Card sx={{ mt: 3 }}>
                <CardContent>
                  <Typography variant="h6">
                    {result.reference}
                  </Typography>

                <Typography sx={{ mt: 2 }}>
                    {result.text}
                  </Typography>

             <Typography
             variant="subtitle2"
             color="text.secondary"
              sx={{ mt: 1 }}>
                    {translation.toUpperCase()}
                  </Typography>
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>
      </Box>
  
  );
}

export default BibleSearch;
