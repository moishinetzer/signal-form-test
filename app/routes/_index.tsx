/* eslint-disable jsx-a11y/label-has-associated-control */
import type { MetaFunction } from "@remix-run/node";
import {
  SignalForm,
  Input,
  FieldsArrayFor,
  AddButton,
  RemoveButton,
} from "signal-form";

export const meta: MetaFunction = () => {
  return [
    { title: "New Remix App" },
    { name: "description", content: "Welcome to Remix!" },
  ];
};

export default function Index() {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", lineHeight: "1.8" }}>
      <h1>Welcome to Remix</h1>
      <SignalForm>
        <label>
          Title: <Input name="title" />
        </label>
        <FieldsArrayFor name="authors">
          <label>
            First name: <Input name="firstName" />
          </label>
          <label>
            Last name: <Input name="lastName" />
          </label>
          <RemoveButton>Remove author</RemoveButton>
        </FieldsArrayFor>
        <AddButton name="authors">Add author</AddButton>
      </SignalForm>
    </div>
  );
}
