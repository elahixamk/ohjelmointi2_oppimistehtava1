import { useEffect, useState } from "react";
import {
  Alert,
  Avatar,
  CircularProgress,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from "@mui/material";
import type { Henkilo } from "../types/Henkilo";

const API_URL = "http://localhost:3103/api/henkilosto";
const KUVAT_URL = "http://localhost:3103/kuvat";

const Henkilosto = () => {
  const [henkilot, setHenkilot] = useState<Henkilo[]>([]);
  const [yhteys, setYhteys] = useState<boolean>(true);
  const [virhe, setVirhe] = useState<string>("");

  const haeHenkilot = async () => {
    try {
      const vastaus = await fetch(API_URL);

      if (vastaus.ok) {
        const data: Henkilo[] = await vastaus.json();
        setHenkilot(data);
      } else {
        const virheData = await vastaus.json();
        setVirhe(virheData.virhe || "Henkilötietoja ei löytynyt");
      }
    } catch {
      setVirhe("Palvelimeen ei saada yhteyttä");
    } finally {
      setYhteys(false);
    }
  };

  useEffect(() => {
    haeHenkilot();
  }, []);

  if (yhteys) {
    return <CircularProgress />;
  }

  if (virhe) {
    return <Alert severity="error">{virhe}</Alert>;
  }

return (
    <List
      sx={{
        bgcolor: "background.paper",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 1,
        padding: 0,
      }}
    >
      {henkilot.map((henkilo, indeksi) => (
        <ListItem
          key={henkilo.id}
          divider={indeksi < henkilot.length - 1}
        >
          <ListItemAvatar>
            <Avatar
              src={`${KUVAT_URL}/${henkilo.kuva}`}
              alt={`${henkilo.etunimi} ${henkilo.sukunimi}`}
            />
          </ListItemAvatar>
          <ListItemText
            primary={`${henkilo.etunimi} ${henkilo.sukunimi}`}
            secondary={henkilo.titteli}
          />
        </ListItem>
      ))}
    </List>
  )};

export default Henkilosto;