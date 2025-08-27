import { Info } from "lucide-react";
import "./App.css";
import FormInput from "./components/form-input";

function App() {
  return (
    <div className=" p-10">
      <div className="grid grid-cols-5 gap-4 w-full">
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          variant="filled"
          enableFocus={false}
          type=""
          iconPosition="right"
          showIcon={true}
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          error
          variant="filled"
          type="number"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          errorMessage="This is an error message"
          variant="filled"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          validated
          variant="filled"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          helperText="This is helper text"
          variant="filled"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          labelStyle="disabled"
          variant="filled"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          labelStyle="default"
          variant="filled"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          labelStyle="inline"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          icon={<Info className="text-form-input-text size-4" />}
        />
        <FormInput label="Label 1" placeholder="Enter value" showIcon />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          error
          errorMessage="This is an error message"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          error
          helperText="This is helper text"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          error
          labelStyle="inline"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          error
          icon={<Info className="text-form-input-text size-4" />}
        />
        <FormInput label="Label 1" placeholder="Enter value" error showIcon />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          validated
          helperText="This is helper text"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          validated
          labelStyle="default"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          validated
          icon={<Info className="text-form-input-text size-4" />}
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          validated
          showIcon
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          labelStyle="disabled"
          icon={<Info className="text-form-input-text size-4" />}
        />

        <span>Next ones</span>
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          errorMessage="This is an error message"
          helperText="This is helper text"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          errorMessage="This is an error message"
          labelStyle="disabled"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          errorMessage="This is an error message"
          labelStyle="default"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          errorMessage="This is an error message"
          labelStyle="inline"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          errorMessage="This is an error message"
          icon={<Info className="text-form-input-text size-4" />}
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          errorMessage="This is an error message"
          showIcon
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          validated
          errorMessage="This is an error message"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          validated
          helperText="This is helper text"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          validated
          labelStyle="disabled"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          validated
          labelStyle="default"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          validated
          labelStyle="inline"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          validated
          icon={<Info className="text-form-input-text size-4" />}
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          validated
          showIcon
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          helperText="This is helper text"
          labelStyle="disabled"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          helperText="This is helper text"
          labelStyle="default"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          helperText="This is helper text"
          labelStyle="inline"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          helperText="This is helper text"
          icon={<Info className="text-form-input-text size-4" />}
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          helperText="This is helper text"
          showIcon
          variant="filled"
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          icon={<Info className="text-form-input-text size-4" />}
          showIcon
        />
        <FormInput
          label="Label 1"
          placeholder="Enter value"
          error
          helperText="This is helper text"
          icon={<Info className="text-form-input-text size-4" />}
        />
      </div>
    </div>
  );
}

export default App;
