import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms'
import { FormsModule }   from '@angular/forms';

import { NgChartsModule  } from 'ng2-charts';
import { ImageCropperModule } from 'ngx-image-cropper';
import { CurrencyMaskConfig, CurrencyMaskModule, CURRENCY_MASK_CONFIG } from "ng2-currency-mask";

//angular-material imports
import { MatLegacyTableModule as MatTableModule } from '@angular/material/legacy-table';
import { MatLegacyPaginatorModule as MatPaginatorModule } from '@angular/material/legacy-paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatLegacyFormFieldModule as MatFormFieldModule } from '@angular/material/legacy-form-field';
import { MatLegacyInputModule as MatInputModule } from '@angular/material/legacy-input';
import { MatNativeDateModule } from '@angular/material/core';
import { MatLegacySelectModule as MatSelectModule } from '@angular/material/legacy-select';
import { MatDatepickerModule } from '@angular/material/datepicker';
// import { MatDayjsDateModule, MAT_DAYJS_DATE_ADAPTER_OPTIONS } from '@tabuckner/material-dayjs-adapter';
import { MatLegacyTabsModule as MatTabsModule } from '@angular/material/legacy-tabs';
import { MatLegacyCheckboxModule as MatCheckboxModule } from '@angular/material/legacy-checkbox';
import { MatIconModule } from "@angular/material/icon";
import { MatLegacyButtonModule as MatButtonModule } from '@angular/material/legacy-button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatLegacyAutocompleteModule as MatAutocompleteModule } from '@angular/material/legacy-autocomplete';
import { MatLegacyDialogModule as MatDialogModule } from '@angular/material/legacy-dialog';



//shared components
import { ContentHeaderComponent } from './content-header/content-header.component';
import { MarketCardComponent } from './market-card/market-card.component';
import { WeatherCardComponent } from './weather-card/weather-card.component';
import { MetricCardComponent } from './metric-card/metric-card.component';
import { BoxCollapsibleComponent } from './box-collapsible/box-collapsible.component';
import { ChartCardComponent } from './chart-card/chart-card.component';
import { LoadingScreenComponent } from './loading-screen/loading-screen.component';
import { FeaturedTableComponent } from './featured-table/featured-table.component';
import { FeaturedImageComponent } from './featured-image/featured-image.component';
import { ModalComponent } from './modal/modal.component';
import { FormFieldComponent } from './form-field/form-field.component';
import { FormFieldDateComponent } from './form-field-date/form-field-date.component';
import { DialogBoxComponent } from './dialog-box/dialog-box.component';
import { PedigreeChartComponent } from './pedigree-chart/pedigree-chart.component';

//directives
import { ScrollableDirective } from './directives/scrollable.directive';

//pipes
import { DynamicPipe } from './pipes/dynamic.pipe';
import { SlideshowComponent } from './slideshow/slideshow.component';
import { BtnIconComponent } from './btn-icon/btn-icon.component';

export const CustomCurrencyMaskConfig: CurrencyMaskConfig = {
    align: "left",
    allowNegative: true,
    decimal: ",",
    precision: 2,
    prefix: "R$ ",
    suffix: "",
    thousands: "."
};

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    NgChartsModule,
    ImageCropperModule,
    CurrencyMaskModule,
    RouterModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatNativeDateModule,
    MatSelectModule,
    MatDatepickerModule,
    // MatDayjsDateModule,
    MatTabsModule,
    MatCheckboxModule,
    MatIconModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatAutocompleteModule,
    MatDialogModule,
  ],
  declarations: [
    ContentHeaderComponent,
    MarketCardComponent,
    WeatherCardComponent,
    MetricCardComponent,
    BoxCollapsibleComponent,
    ChartCardComponent,
    LoadingScreenComponent,
    FeaturedTableComponent,
    ScrollableDirective,
    DynamicPipe,
    ModalComponent,
    FormFieldComponent,
    FormFieldDateComponent,
    DialogBoxComponent,
    FeaturedImageComponent,
    PedigreeChartComponent,
    SlideshowComponent,
    BtnIconComponent,
  ],
  exports: [
    NgChartsModule,
    CurrencyMaskModule,
    ReactiveFormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatNativeDateModule,
    MatSelectModule,
    MatDatepickerModule,
    // MatDayjsDateModule,
    MatTabsModule,
    MatCheckboxModule,
    MatIconModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatAutocompleteModule,
    MatDialogModule,
    ScrollableDirective,
    DynamicPipe,
    ContentHeaderComponent,
    MarketCardComponent,
    WeatherCardComponent,
    MetricCardComponent,
    BoxCollapsibleComponent,
    ChartCardComponent,
    LoadingScreenComponent,
    FeaturedTableComponent,
    FeaturedImageComponent,
    ModalComponent,
    FormFieldComponent,
    FormFieldDateComponent,
    DialogBoxComponent,
    PedigreeChartComponent,
    SlideshowComponent,
    BtnIconComponent,
  ],
  providers: [
    // { provide: MAT_DAYJS_DATE_ADAPTER_OPTIONS, useValue: { useUtc: true } },
    { provide: CURRENCY_MASK_CONFIG, useValue: CustomCurrencyMaskConfig },
  ]
})
export class SharedModule { }
