import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Textarea } from "../ui/Textarea";
import { Select } from "../ui/Select";
import { TagInput } from "../ui/TagInput";
import { Vacancy } from "../../types/api";

const vacancySchema = z
  .object({
    title: z.string().min(3, "Ingresa un título"),
    description: z.string().min(10, "La descripción es requerida"),
    technologies: z.array(z.string()).min(1, "Agrega al menos una tecnología"),
    seniority: z.string().min(2, "Selecciona un seniority"),
    customSeniority: z.string().optional(),
    softSkills: z.array(z.string()).optional().default([]),
    location: z.string().min(2, "Selecciona una ubicación"),
    customLocation: z.string().optional(),
    mode: z.string().min(2, "Selecciona modalidad"),
    salaryRange: z.string().min(3, "Indica el rango salarial"),
    company: z.string().min(2, "Ingresa la empresa"),
    maxApplicants: z.coerce.number().min(1, "Debe ser al menos 1")
  })
  .refine((values) => (values.seniority === "Custom" ? Boolean(values.customSeniority) : true), {
    message: "Ingresa un seniority personalizado",
    path: ["customSeniority"]
  })
  .refine((values) => (values.location === "OTRO" ? Boolean(values.customLocation) : true), {
    message: "Ingresa una ubicación",
    path: ["customLocation"]
  });

export type VacancyFormValues = z.infer<typeof vacancySchema>;

export type VacancyPayload = Omit<Vacancy, "id" | "createdAt" | "updatedAt" | "applicationsCount">;

interface VacancyFormProps {
  defaultValues?: Partial<Vacancy>;
  onSubmit: (values: VacancyPayload) => Promise<void> | void;
  loading?: boolean;
}

const seniorityOptions = ["Junior", "Mid", "Senior", "Custom"];
const locationOptions = ["Medellín", "Barranquilla", "Bogotá", "Cartagena", "OTRO"];
const modeOptions = ["Remoto", "Híbrido", "Presencial"];

export const VacancyForm = ({ defaultValues, onSubmit, loading }: VacancyFormProps) => {
  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors }
  } = useForm<VacancyFormValues>({
    resolver: zodResolver(vacancySchema),
    defaultValues: {
      title: defaultValues?.title || "",
      description: defaultValues?.description || "",
      technologies: defaultValues?.technologies || [],
      seniority: seniorityOptions.includes(defaultValues?.seniority || "") ? defaultValues?.seniority || "Mid" : "Custom",
      customSeniority: seniorityOptions.includes(defaultValues?.seniority || "") ? "" : defaultValues?.seniority || "",
      softSkills: defaultValues?.softSkills || [],
      location: locationOptions.includes(defaultValues?.location || "") ? defaultValues?.location || "Medellín" : "OTRO",
      customLocation: locationOptions.includes(defaultValues?.location || "") ? "" : defaultValues?.location || "",
      mode: defaultValues?.mode || "Remoto",
      salaryRange: defaultValues?.salaryRange || "",
      company: defaultValues?.company || "",
      maxApplicants: defaultValues?.maxApplicants || 1
    }
  });

  const watchSeniority = watch("seniority");
  const watchLocation = watch("location");

  useEffect(() => {
    if (defaultValues?.technologies) {
      setValue("technologies", defaultValues.technologies);
    }
    if (defaultValues?.softSkills) {
      setValue("softSkills", defaultValues.softSkills);
    }
  }, [defaultValues, setValue]);

  const handleFormSubmit = (values: VacancyFormValues) => {
    const payload: VacancyPayload = {
      title: values.title,
      description: values.description,
      technologies: values.technologies,
      seniority: values.seniority === "Custom" ? values.customSeniority || "Custom" : values.seniority,
      softSkills: values.softSkills || [],
      location: values.location === "OTRO" ? values.customLocation || "Otro" : values.location,
      mode: values.mode,
      salaryRange: values.salaryRange,
      company: values.company,
      maxApplicants: values.maxApplicants
    };
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <Input label="Título" {...register("title")} error={errors.title?.message} />
      <Textarea label="Descripción" rows={4} {...register("description")} error={errors.description?.message} />

      <Controller
        control={control}
        name="technologies"
        render={({ field }) => <TagInput label="Tecnologías" placeholder="Agrega una tecnología y presiona Enter" value={field.value} onChange={field.onChange} error={errors.technologies?.message} />}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Select label="Seniority" {...register("seniority")} error={errors.seniority?.message}>
          {seniorityOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </Select>
        {watchSeniority === "Custom" && <Input label="Seniority personalizado" {...register("customSeniority")} error={errors.customSeniority?.message} />}
      </div>

      <Controller
        control={control}
        name="softSkills"
        render={({ field }) => <TagInput label="Soft skills" placeholder="Comunicación,Trabajo en equipo..." value={field.value} onChange={field.onChange} error={errors.softSkills?.message} />}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Select label="Ubicación" {...register("location")} error={errors.location?.message}>
          {locationOptions.map((option) => (
            <option key={option} value={option}>
              {option === "OTRO" ? "Otro" : option}
            </option>
          ))}
        </Select>
        {watchLocation === "OTRO" && <Input label="Ubicación personalizada" {...register("customLocation")} error={errors.customLocation?.message} />}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Select label="Modalidad" {...register("mode")} error={errors.mode?.message}>
          {modeOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </Select>
        <Input label="Rango salarial" {...register("salaryRange")} error={errors.salaryRange?.message} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Empresa" {...register("company")} error={errors.company?.message} />
        <Input type="number" label="Cupo máximo" min={1} {...register("maxApplicants", { valueAsNumber: true })} error={errors.maxApplicants?.message} />
      </div>

      <div className="flex justify-end">
        <Button type="submit" loading={loading}>
          Guardar vacante
        </Button>
      </div>
    </form>
  );
};
