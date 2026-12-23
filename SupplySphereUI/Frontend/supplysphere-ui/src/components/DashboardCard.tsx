import { Card, CardContent, Typography } from "@mui/material";

interface Props {
  title: string;
  value: number;
}

function DashboardCard({ title, value }: Props) {
  return (
    <Card
      sx={{
        borderRadius: 2,
        boxShadow: 1,
        Width: "100%",
        borderTop: "3px solid #93C5FD",
      }}
    >
      <CardContent>
        <Typography color="text.secondary">
          {title}
        </Typography>

        <Typography 
            variant="h4"
            sx={{
                fontWeight: "bold",
                mt: 1,
            }}
        >
            {value}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default DashboardCard;