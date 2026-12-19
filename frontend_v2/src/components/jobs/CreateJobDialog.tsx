
import { useState } from "react";
import {
  FileText,
  Globe,
  Mail,
  Plus,
  Webhook,
  Loader2,
} from "lucide-react";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  createJobSchema,
  type CreateJobFormValues,
} from "./jobSchema";

import DateTimePicker from "../common/DateTimePicker";
import { useCreateJob } from "@/hooks/useCreateJob";

const defaultValues: CreateJobFormValues = {
  name: "",
  description: "",
  type: "send_email",
  runAt: new Date(),
  maxAttempts: 3,
  payload: "{}",
};

const CreateJobDialog = () => {
  const [open, setOpen] = useState(false);

  const createJobMutation = useCreateJob();

  const form = useForm<CreateJobFormValues>({
    resolver: zodResolver(createJobSchema),
    defaultValues,
    mode: "onSubmit",
  });

  const onSubmit = async (data: CreateJobFormValues) => {
    if (createJobMutation.isPending) return;
    console.log(data,"heer run at");
    try {
      const job = {
        ...data,
        description: data.description || null,
        runAt: data.runAt?.toISOString() ?? null,
        payload: JSON.parse(data.payload),
      };

      await createJobMutation.mutateAsync(job);

      toast.success("Job created successfully");

      form.reset(defaultValues);
      setOpen(false);
    } catch (error) {
      console.error("Failed to create job:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to create job. Please try again."
      );
    }
  };

  const handleOpenChange = (value: boolean) => {
    if (createJobMutation.isPending) return;

    setOpen(value);

    if (!value) {
      form.reset(defaultValues);
    }
  };

  return (
    <Drawer
      open={open}
      onOpenChange={handleOpenChange}
      showSwipeHandle={false}
      swipeDirection="right"
    >
      <DrawerTrigger
        render={
          <Button className="bg-accent-primary hover:bg-accent-hover">
            <Plus size={18} />
            Create Job
          </Button>
        }
      />

      <DrawerContent
        className="
          ml-auto
          h-screen
          w-full
          max-w-xl
          rounded-none
          border-l
          border-border
          bg-background
        "
      >
        {/* Header */}
        <DrawerHeader className="shrink-0 border-b border-border px-6 py-5">
          <DrawerTitle className="text-xl">
            Create Job
          </DrawerTitle>

          <DrawerDescription>
            Configure a new job and schedule when it should run.
          </DrawerDescription>
        </DrawerHeader>

        {/* Form */}
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="min-h-0 flex-1 overflow-y-auto px-6 py-6 scrollbar-thumb-accent scrollbar-thin">
            <div className="space-y-7">

              {/* Basic Information */}
              <section className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-text-primary">
                    Basic Information
                  </h3>

                  <p className="mt-1 text-xs text-text-secondary">
                    Give your job a name and describe what it does.
                  </p>
                </div>

                {/* Job Name */}
                <div className="space-y-2">
                  <Label htmlFor="name">Job Name</Label>

                  <Input
                    id="name"
                    placeholder="generate-monthly-report"
                    {...form.register("name")}
                    aria-invalid={!!form.formState.errors.name}
                  />

                  {form.formState.errors.name && (
                    <p className="text-sm text-destructive">
                      {form.formState.errors.name.message}
                    </p>
                  )}
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>

                  <Textarea
                    id="description"
                    placeholder="Generate the monthly sales report"
                    rows={3}
                    {...form.register("description")}
                  />

                  {form.formState.errors.description && (
                    <p className="text-sm text-destructive">
                      {form.formState.errors.description.message}
                    </p>
                  )}
                </div>
              </section>

              {/* Job Configuration */}
              <section className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-text-primary">
                    Job Configuration
                  </h3>

                  <p className="mt-1 text-xs text-text-secondary">
                    Choose how this job should be executed.
                  </p>
                </div>

                {/* Job Type */}
                <div className="space-y-2">
                  <Label htmlFor="type">Job Type</Label>

                  <Controller
                    name="type"
                    control={form.control}
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger
                          id="type"
                          className="h-auto min-h-11 w-full"
                        >
                          <SelectValue />
                        </SelectTrigger>

                        <SelectContent className="w-full">
                          <SelectItem value="send_email">
                            <div className="flex items-center gap-3">
                              <Mail size={17} />
                              <span>Send Email</span>
                            </div>
                          </SelectItem>

                          {/* <SelectItem value="generate_report">
                            <div className="flex items-center gap-3">
                              <FileText size={17} />
                              <span>Generate Report</span>
                            </div>
                          </SelectItem>

                          <SelectItem value="webhook_call">
                            <div className="flex items-center gap-3">
                              <Webhook size={17} />
                              <span>Webhook Call</span>
                            </div>
                          </SelectItem>

                          <SelectItem value="trigger_api">
                            <div className="flex items-center gap-3">
                              <Globe size={17} />
                              <span>Trigger API</span>
                            </div>
                          </SelectItem> */}
                        </SelectContent>
                      </Select>
                    )}
                  />

                  {form.formState.errors.type && (
                    <p className="text-sm text-destructive">
                      {form.formState.errors.type.message}
                    </p>
                  )}
                </div>

                {/* Max Attempts + Run At */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  {/* Max Attempts */}
                  <div className="space-y-2">
                    <Label htmlFor="maxAttempts">
                      Max Attempts
                    </Label>

                    <Input
                      id="maxAttempts"
                      type="number"
                      min={1}
                      max={10}
                      {...form.register("maxAttempts", {
                        valueAsNumber: true,
                      })}
                      aria-invalid={!!form.formState.errors.maxAttempts}
                    />

                    <p className="text-xs text-text-secondary">
                      Number of times the worker can retry.
                    </p>

                    {form.formState.errors.maxAttempts && (
                      <p className="text-sm text-destructive">
                        {form.formState.errors.maxAttempts.message}
                      </p>
                    )}
                  </div>

                  {/* Run At */}
                  <div className="space-y-2">
                    <Label htmlFor="runAt">Run At</Label>

                    <Controller
                      control={form.control}
                      name="runAt"
                      render={({ field }) => (
                        <DateTimePicker
                          value={field.value}
                          onChange={field.onChange}
                        />
                      )}
                    />

                    <p className="text-xs text-text-secondary">
                      Leave empty to run immediately.
                    </p>

                    {form.formState.errors.runAt && (
                      <p className="text-sm text-destructive">
                        {form.formState.errors.runAt.message}
                      </p>
                    )}
                  </div>
                </div>
              </section>

              {/* Job Payload */}
              <section className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-text-primary">
                    Job Payload
                  </h3>

                  <p className="mt-1 text-xs text-text-secondary">
                    Provide the data required by the worker.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="payload">JSON Payload</Label>

                  <Textarea
                    id="payload"
                    rows={10}
                    spellCheck={false}
                    className="
                      resize-y
                      bg-muted/30
                      font-mono
                      text-sm
                      leading-6
                    "
                    placeholder={`{
  "email": "user@example.com",
  "subject": "Welcome"
}`}
                    {...form.register("payload")}
                    aria-invalid={!!form.formState.errors.payload}
                  />

                  {form.formState.errors.payload && (
                    <p className="text-sm text-destructive">
                      {form.formState.errors.payload.message}
                    </p>
                  )}
                </div>
              </section>

              {/* Example */}
              <div className="rounded-lg border border-border bg-muted/30 p-4">
                <div className="mb-2 text-xs font-medium text-text-primary">
                  Example payload
                </div>

                <pre className="overflow-x-auto text-xs leading-5 text-text-secondary">
{`{
  "email": "user@example.com",
  "subject": "Welcome"
}`}
                </pre>
              </div>
            </div>
          </div>

          {/* Footer */}
          <DrawerFooter className="shrink-0 border-t border-border bg-card px-6 py-4">
            <div className="flex w-full justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleOpenChange(false)}
                disabled={createJobMutation.isPending}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={createJobMutation.isPending}
                className="bg-accent-primary hover:bg-accent-hover"
              >
                {createJobMutation.isPending ? (
                  <>
                    <Loader2 size={16} className="mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Plus size={16} className="mr-2" />
                    Create Job
                  </>
                )}
              </Button>
            </div>
          </DrawerFooter>
        </form>
      </DrawerContent>
    </Drawer>
  );
};

export default CreateJobDialog;
