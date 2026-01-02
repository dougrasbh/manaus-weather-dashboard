import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Text, Title } from "./styles"

interface Props {
  title: string;
  content: string;
  icon: React.ReactNode;
}

export function CardComponent({ title, content, icon }: Props) {
  return (
    <Card className="@container/card max-w-[190px] max-w-sm rounded-[20px] bg-white shadow-[0_10px_4px_rgba(0,0,0,0.25)]">
      <CardHeader>
        <CardTitle className="flex justify-center">
          {icon}
          <Title>{title}</Title>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex justify-center">
        <Text>{content}</Text>
      </CardContent>
    </Card>
  )
}