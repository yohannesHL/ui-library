import type { ComponentProps } from 'react';
import { useState } from 'react';
import { DateField, Dialog, DialogTrigger, ListBox, NumberField } from 'react-aria-components';
import { useForm } from 'react-hook-form';
import { useListData } from 'react-stately';
import { Button } from '../components/base/buttons/Button';
import { ButtonGroup, ButtonGroupItem } from '../components/base/button-group/ButtonGroup';
import { Dropdown } from '../components/base/dropdown/Dropdown';
import { FileTrigger } from '../components/base/file-upload-trigger/FileUploadTrigger';
import { FormField, HookForm } from '../components/base/form/HookForm';
import { Input, InputBase, TextField } from '../components/base/input/Input';
import { InputDateBase } from '../components/base/input/InputDate';
import { InputNumberBase } from '../components/base/input/InputNumber';
import { InputGroup } from '../components/base/input/InputGroup';
import { PinInput } from '../components/base/input/PinInput';
import { RadioButton, RadioGroup } from '../components/base/radio-buttons/RadioButtons';
import { ComboBox } from '../components/base/select/Combobox';
import { MultiSelect } from '../components/base/select/MultiSelect';
import { Popover } from '../components/base/select/popover';
import { Select } from '../components/base/select/Select';
import { SelectItem } from '../components/base/select/SelectItem';
import type { SelectItemType } from '../components/base/select/SelectShared';
import { TagSelect, TagSelectTagsValue } from '../components/base/select/TagSelect';
import { Tag, TagGroup, TagList } from '../components/base/tags/tags';
import { TextAreaBase } from '../components/base/textarea/Textarea';
import { Tooltip, TooltipTrigger } from '../components/base/tooltip/Tooltip';
import { ImageCropper, Img } from '../components/shared-assets/image-cropper/cropper';

const options: SelectItemType[] = [{ id: 'alex', label: 'Alex Morgan' }, { id: 'sam', label: 'Sam Rivera' }, { id: 'jules', label: 'Jules Chen' }];
const image = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400"><rect width="640" height="400" fill="#e9e4f5"/><circle cx="320" cy="200" r="90" fill="#7f56d9"/></svg>');

export function SelectExample(props: Omit<ComponentProps<typeof Select>, 'children'>) {
  return <Select label="Team member" {...props} items={options}>{(item) => <Select.Item id={item.id} label={item.label} />}</Select>;
}
export function ComboBoxExample(props: Omit<ComponentProps<typeof ComboBox>, 'children'>) {
  return <ComboBox label="Team member" {...props} items={options}>{(item) => <SelectItem id={item.id} label={item.label} />}</ComboBox>;
}
export function MultiSelectExample(props: Omit<ComponentProps<typeof MultiSelect>, 'children'>) {
  return <MultiSelect label="Team members" {...props} items={options}>{(item) => <SelectItem id={item.id} label={item.label} />}</MultiSelect>;
}
export function SelectItemExample(props: ComponentProps<typeof SelectItem>) {
  return <ListBox aria-label="Team members"><SelectItem {...props} /></ListBox>;
}
export function PopoverExample(props: ComponentProps<typeof Popover>) {
  return <DialogTrigger><Button>Open popover</Button><Popover {...props}><Dialog className="p-4">Popover content</Dialog></Popover></DialogTrigger>;
}
export function TagSelectExample(props: Omit<ComponentProps<typeof TagSelect>, 'selectedItems' | 'children'>) {
  const selectedItems = useListData({ initialItems: [options[0]] });
  return <TagSelect label="Team members" {...props} selectedItems={selectedItems} items={options}>{(item) => <SelectItem id={item.id} label={item.label} />}</TagSelect>;
}
export function TagSelectValueExample(props: ComponentProps<typeof TagSelectTagsValue>) {
  // This value renderer needs TagSelect's private context; its public parent
  // forwards these options to the same TagSelectTagsValue instance.
  return <TagSelectExample size={props.size} shortcut={props.shortcut} placeholder={props.placeholder} icon={props.icon} isDisabled={props.isDisabled} />;
}
export function RadioButtonExample(props: ComponentProps<typeof RadioButton>) {
  return <RadioGroup aria-label="Plan"><RadioButton label="Standard" {...props} /></RadioGroup>;
}
export function RadioGroupExample(props: Omit<ComponentProps<typeof RadioGroup>, 'children'>) {
  return <RadioGroup aria-label="Plan" {...props}><RadioButton value="standard" label="Standard" /><RadioButton value="pro" label="Pro" /></RadioGroup>;
}
export function ButtonGroupExample(props: ComponentProps<typeof ButtonGroup>) {
  return <ButtonGroup aria-label="Text alignment" {...props}><ButtonGroupItem id="left">Left</ButtonGroupItem><ButtonGroupItem id="center">Center</ButtonGroupItem><ButtonGroupItem id="right">Right</ButtonGroupItem></ButtonGroup>;
}
export function ButtonGroupItemExample(props: ComponentProps<typeof ButtonGroupItem>) {
  return <ButtonGroup aria-label="View"><ButtonGroupItem id="list" {...props}>List</ButtonGroupItem></ButtonGroup>;
}
export function TagExample(props: ComponentProps<typeof Tag>) {
  return <TagGroup label="Topics"><TagList><Tag id="design" {...props}>Design</Tag></TagList></TagGroup>;
}
export function TagGroupExample(props: ComponentProps<typeof TagGroup>) {
  return <TagGroup {...props}><TagList><Tag id="design">Design</Tag><Tag id="engineering">Engineering</Tag></TagList></TagGroup>;
}
export function TagListExample(props: ComponentProps<typeof TagList>) {
  return <TagGroup label="Topics"><TagList {...props}><Tag id="design">Design</Tag><Tag id="engineering">Engineering</Tag></TagList></TagGroup>;
}
export function InputBaseExample(props: ComponentProps<typeof InputBase>) {
  return <TextField aria-label="Email"><InputBase placeholder="alex@example.com" {...props} /></TextField>;
}
export function TextFieldExample(props: ComponentProps<typeof TextField>) {
  return <TextField aria-label="Email" {...props}><InputBase placeholder="alex@example.com" /></TextField>;
}
export function TextAreaBaseExample(props: ComponentProps<typeof TextAreaBase>) {
  return <TextField aria-label="Message"><TextAreaBase placeholder="Write a message" {...props} /></TextField>;
}
export function InputDateBaseExample(props: ComponentProps<typeof InputDateBase>) {
  return <DateField aria-label="Date"><InputDateBase {...props} /></DateField>;
}
export function InputNumberBaseExample(props: ComponentProps<typeof InputNumberBase>) {
  return <NumberField aria-label="Quantity" defaultValue={3}><InputNumberBase {...props} /></NumberField>;
}
export function InputGroupExample(props: Omit<ComponentProps<typeof InputGroup>, 'children'>) {
  return <TextField aria-label="Website"><InputGroup {...props}><InputBase placeholder="example.com" /></InputGroup></TextField>;
}
export function PinInputExample(props: ComponentProps<typeof PinInput>) {
  return <PinInput {...props}><PinInput.Label>Verification code</PinInput.Label><PinInput.Group maxLength={4}>{[0, 1, 2, 3].map((index) => <PinInput.Slot key={index} index={index} />)}</PinInput.Group></PinInput>;
}
export function TooltipExample(props: Omit<ComponentProps<typeof Tooltip>, 'children'>) {
  return <Tooltip {...props}><TooltipTrigger>Hover or focus for details</TooltipTrigger></Tooltip>;
}
export function TooltipTriggerExample(props: ComponentProps<typeof TooltipTrigger>) {
  return <Tooltip title="Helpful information"><TooltipTrigger {...props}>Hover or focus for details</TooltipTrigger></Tooltip>;
}
export function FileTriggerExample(props: Omit<ComponentProps<typeof FileTrigger>, 'children'>) {
  return <FileTrigger {...props}><Button>Choose a file</Button></FileTrigger>;
}
export function HookFormExample(props: Omit<ComponentProps<typeof HookForm>, 'form' | 'children'>) {
  const form = useForm({ defaultValues: { email: '' } });
  return <HookForm {...props} form={form}><FormField name="email" control={form.control}>{({ field }) => <Input label="Email" {...field} />}</FormField></HookForm>;
}
export function FormFieldExample() {
  const form = useForm({ defaultValues: { email: '' } });
  return <HookForm form={form}><FormField name="email" control={form.control}>{({ field }) => <Input label="Email" {...field} />}</FormField></HookForm>;
}
export function CropperExample(props: Omit<ComponentProps<typeof ImageCropper>, 'onChange' | 'children' | 'crop'>) {
  const [crop, setCrop] = useState<ComponentProps<typeof ImageCropper>['crop']>({ unit: '%', x: 10, y: 10, width: 70, height: 70 });
  return <div className="max-w-lg"><ImageCropper {...props} crop={crop} onChange={(_, percent) => setCrop(percent)}><Img src={image} /></ImageCropper></div>;
}
export function DropdownExample() {
  return <Dropdown.Root><Button>Open menu</Button><Dropdown.Popover><Dropdown.Menu aria-label="Actions"><Dropdown.Item id="edit" label="Edit" /><Dropdown.Item id="duplicate" label="Duplicate" /></Dropdown.Menu></Dropdown.Popover></Dropdown.Root>;
}
