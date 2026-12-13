import {
  Button,
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components";

interface ListItemProps {
  title: string;
}

export const ListItem = ({ title }: ListItemProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>
          Enter your email below to login to your account
        </CardDescription>
        <CardAction>
          <Button variant="link">Watch movie</Button>
        </CardAction>
      </CardHeader>
    </Card>
  );
};
