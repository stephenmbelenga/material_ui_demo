import {
  Typography,
  AppBar,
  Button,
  Card,
  Stack,
  CardActions,
  CardContent,
  CssBaseline,
  CardMedia,
  Grid,
  Toolbar,
  Container,
} from "@mui/material";
import { PhotoCamera } from "@mui/icons-material";

const items = [1, 2, 3, 4, 5, 6, 7, 8, 9];
function App() {
  return (
    <>
      <CssBaseline />
      <AppBar position="sticky">
        <Toolbar>
          <PhotoCamera sx={{ mr: 2 }} />
          <Typography variant="h6">Photo Album</Typography>
        </Toolbar>
      </AppBar>
      <main>
        <div>
          <Container maxWidth="sm" sx={{ backgroundColor: "background.paper" }}>
            <Typography
              variant="h2"
              align="center"
              color="textPrimary"
              gutterBottom
              sx={{ mt: 5 }}
            >
              Photo Galery
            </Typography>
            <Typography
              variant="h5"
              align="left"
              color="textSecondary"
              paragraph
            >
              Consequatur sunt, ut suscipit debitis sit optio praesentium
              placeat libero quos nesciunt harum adipisci esse vitae est magni,
              iure laudantium.
            </Typography>
            <div>
              <Grid container justify="center">
                <Stack direction="row" spacing={2} sx={{ mt: 5 }}>
                  <Button variant="contained" color="primary">
                    Check out my photos
                  </Button>

                  <Button variant="outlined" color="primary">
                    Explore more
                  </Button>
                </Stack>
              </Grid>
            </div>
          </Container>
        </div>
        <Container maxWidth="90%" sx={{ py: 6 }}>
          <Grid container spacing={3}>
            {items.map((item) => (
              <Grid item key={item} size={{ xs: 12, sm: 6, md: 4, lg: 4 }}>
                <Card
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
                  <CardMedia
                    image="https://images.unsplash.com/photo-1698594380432-270f92bf6235?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHNvdXJjZXxlbnwwfHwwfHx8MA%3D%3D"
                    title="Image title"
                    sx={{ aspectRatio: "16/9" }}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" gutterBottom>
                      Description
                    </Typography>
                    <Typography variant="h5" gutterBottom>
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Est, earum!
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button size="small" color="primary">
                      View
                    </Button>
                    <Button size="small" color="primary">
                      Edit
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </main>

      <footer>
        <Typography variant="subtitle2" align="center" sx={{ mt: 4 }}>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sapiente,
          culpa.
        </Typography>
        <Typography variant="subtitle1" align="center" sx={{ my: 4 }}>
          &copy;{new Date().getFullYear()}. All rights reserved.
        </Typography>
      </footer>
    </>
  );
}

export default App;
