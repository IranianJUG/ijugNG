import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ParallaxDirective } from '../../directives/parallax.directive';

/** The place behind all pages: Mount Damavand at dawn. Nearer layers move more than distant ones. */
@Component({
  selector: 'app-scene',
  templateUrl: './scene.component.html',
  styleUrl: './scene.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [ParallaxDirective],
  host: { 'aria-hidden': 'true' },
})
export class SceneComponent {}
