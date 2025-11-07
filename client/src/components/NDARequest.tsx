import { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Fade,
} from "@mui/material";
import backgroundImage from "@assets/Nami_Landing_Page.png";

const ZAPIER_WEBHOOK_URL =
  "https://hooks.zapier.com/hooks/catch/21047578/2f2q83b/";

export default function NDARequest() {
  const [submitted, setSubmitted] = useState(false);
  const [urlParams, setUrlParams] = useState<URLSearchParams | null>(null);
  const [buyerName, setBuyerName] = useState<string>("");
  const [listingIdentifier, setListingIdentifier] =
    useState<string>("this opportunity");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setUrlParams(params);

    const name = params.get("BuyerName");
    const listing = params.get("ListingIdentifier");

    if (name) setBuyerName(name);
    if (listing) setListingIdentifier(listing);
  }, []);

  const handleRequestNDA = async () => {
    if (!urlParams) return;

    try {
      const webhookUrl = `${ZAPIER_WEBHOOK_URL}?${urlParams.toString()}`;
      await fetch(webhookUrl, {
        method: "GET",
        mode: "no-cors",
      });

      console.log("NDA request submitted to Zapier webhook");
      setSubmitted(true);
    } catch (error) {
      console.error("Error sending webhook:", error);
      setSubmitted(true);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        px: 2,
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          filter: "blur(7px) brightness(0.9) saturate(0.45)",
          zIndex: 0,
        },
      }}
    >
      <Card
        elevation={3}
        sx={{
          maxWidth: 600,
          width: "100%",
          px: { xs: 4, sm: 5, md: 6 },
          py: { xs: 4, sm: 5, md: 6 },
          position: "relative",
          zIndex: 1,
        }}
      >
        <CardContent sx={{ p: 0, "&:last-child": { pb: 0 } }}>
          {!submitted ? (
            <Fade in={!submitted} timeout={400}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 3,
                  textAlign: "center",
                  transform: submitted ? "translateY(-20px)" : "translateY(0)",
                  transition: "transform 400ms ease-in-out",
                }}
              >
                {buyerName && (
                  <Typography
                    variant="h6"
                    component="p"
                    sx={{
                      color: "text.secondary",
                      mb: -1,
                    }}
                    data-testid="text-buyer-greeting"
                  >
                    Hello, {buyerName}!
                  </Typography>
                )}

                <Typography
                  variant="h5"
                  component="h1"
                  sx={{
                    color: "text.primary",
                  }}
                  data-testid="text-nda-question"
                >
                  You can start with{" "}
                  <Box
                    component="span"
                    sx={{
                      fontWeight: 700,
                      color: "primary.main",
                    }}
                    data-testid="text-listing-identifier"
                  >
                    {listingIdentifier}
                  </Box>{" "}
                  by signing your NDA:
                </Typography>

                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleRequestNDA}
                  disabled={submitted}
                  data-testid="button-request-nda"
                  sx={{
                    width: { xs: "100%", sm: "auto" },
                    minWidth: { sm: 240 },
                  }}
                >
                  Request your NDA today!
                </Button>
              </Box>
            </Fade>
          ) : (
            <Fade in={submitted} timeout={500}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  transform: submitted ? "translateY(0)" : "translateY(20px)",
                  transition: "transform 500ms ease-in-out",
                }}
              >
                <Typography
                  variant="h6"
                  component="h2"
                  sx={{
                    color: "text.primary",
                    mb: 1,
                  }}
                  data-testid="text-thank-you-title"
                >
                  Thank you for your interest in{" "}
                  <Box
                    component="span"
                    sx={{
                      fontWeight: 700,
                      color: "primary.main",
                    }}
                  >
                    {listingIdentifier}
                  </Box>
                  !
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    color: "text.secondary",
                  }}
                  data-testid="text-thank-you-message"
                >
                  You should receive your NDA shortly.
                </Typography>
              </Box>
            </Fade>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
