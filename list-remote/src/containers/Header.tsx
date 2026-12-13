import { Field, FieldDescription, FieldLabel, Input } from "@/components";

export const Header = () => {
  return (
    <div>
      <Field>
        <FieldLabel>Search a movie</FieldLabel>
        <Input id="search-input" placeholder="Type movie name here..." />
        <FieldDescription>
          You can search for any movie in the list here.
        </FieldDescription>
      </Field>
    </div>
  );
};
