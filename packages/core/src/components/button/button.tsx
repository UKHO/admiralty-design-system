import { Component, Prop, h, Element } from '@stencil/core';
import { ButtonVariant } from './button.types';

@Component({
  tag: 'admiralty-button',
  styleUrl: 'button.scss',
  scoped: true,
})
export class ButtonComponent {
  @Element() el: HTMLElement;
  /**
   * The type of button to render. Valid values are `primary`, `secondary`, `warning`, `text`, `icon` and `icon-secondary`.
   * Default value is `primary`.
   */
  @Prop() variant: ButtonVariant = 'primary';
  /**
   * When passed Material Icon name, then an icon will be rendered.
   */
  @Prop() icon: string;
  /**
   * Determines whether the button is disabled. A button in disabled state will not fire click output events.
   */
  @Prop({ reflect: true }) disabled = false;
  /**
   * Whether the button is rendered without a border.
   */
  @Prop() borderless = false;
  /**
   * The default behavior of the button. Valid values are `button`, `submit` and `reset`.
   * Default value is `submit`.
   */
  @Prop() type: 'button' | 'submit' | 'reset' = 'submit';
  /**
   * The `<form>` element to associate the button with (its form owner).
   */
  @Prop() form: string;
  /**
   * The name of the button, submitted as a pair with the button's value as part of the form data,
   * when that button is used to submit the form.
   */
  @Prop() name: string;
  /**
   * Defines the value associated with the button's name when it's submitted with the form data.
   * This value is passed to the server in params when the form is submitted using this button.
   */
  @Prop() value: string;

  render() {
    const hasTextContent = this.el.textContent.trim().length > 0;

    const { form, name, value } = this;
    const props = {
      ...(form && { form }),
      ...(name && { name }),
      ...(value && { value }),
    };

    return (
      <button type={this.type} disabled={this.disabled} class={{ [this.variant]: true, borderless: this.borderless }} {...props}>
        <slot></slot>
        {this.icon ? <admiralty-icon name={this.icon} class={`${hasTextContent ? 'icon-padding' : ''}`}></admiralty-icon> : undefined}
      </button>
    );
  }
}
