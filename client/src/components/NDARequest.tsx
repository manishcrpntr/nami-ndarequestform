import { useState } from 'react';
import { Box, Card, CardContent, Typography, Button, Fade } from '@mui/material';

interface NDARequestProps {
  opportunityName?: string;
}

export default function NDARequest({ opportunityName = 'Opportunity' }: NDARequestProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleRequestNDA = () => {
    console.log('NDA request submitted');
    setSubmitted(true);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        px: 2,
      }}
    >
      <Card
        elevation={3}
        sx={{
          maxWidth: 600,
          width: '100%',
          px: { xs: 4, sm: 5, md: 6 },
          py: { xs: 4, sm: 5, md: 6 },
        }}
      >
        <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
          {!submitted ? (
            <Fade in={!submitted} timeout={400}>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 3,
                  textAlign: 'center',
                  transform: submitted ? 'translateY(-20px)' : 'translateY(0)',
                  transition: 'transform 400ms ease-in-out',
                }}
              >
                <Typography
                  variant="h5"
                  component="h1"
                  sx={{
                    color: 'text.primary',
                  }}
                  data-testid="text-nda-question"
                >
                  You can start with{' '}
                  <Box
                    component="span"
                    sx={{
                      fontWeight: 700,
                      color: 'primary.main',
                    }}
                  >
                    {opportunityName}
                  </Box>{' '}
                  by signing your NDA:
                </Typography>

                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleRequestNDA}
                  disabled={submitted}
                  data-testid="button-request-nda"
                  sx={{
                    width: { xs: '100%', sm: 'auto' },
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
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  transform: submitted ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'transform 500ms ease-in-out',
                }}
              >
                <Typography
                  variant="h6"
                  component="h2"
                  sx={{
                    color: 'text.primary',
                    mb: 1,
                  }}
                  data-testid="text-thank-you-title"
                >
                  Thank you for your interest in{' '}
                  <Box
                    component="span"
                    sx={{
                      fontWeight: 700,
                      color: 'primary.main',
                    }}
                  >
                    {opportunityName}
                  </Box>
                  !
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    color: 'text.secondary',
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
