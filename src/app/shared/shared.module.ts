import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms'
import { FormsModule }   from '@angular/forms';

import { NgChartsModule  } from 'ng2-charts';
import { ImageCropperModule } from 'ngx-image-cropper';
import { CurrencyMaskConfig, CurrencyMaskModule, CURRENCY_MASK_CONFIG } from "ng2-currency-mask";

//angular-material imports
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
// import { MatDayjsDateModule, MAT_DAYJS_DATE_ADAPTER_OPTIONS } from '@tabuckner/material-dayjs-adapter';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from "@angular/material/icon";
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatDialogModule } from '@angular/material/dialog';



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
