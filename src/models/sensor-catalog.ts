/*
 * Copyright (c) 2025 Naval Group
 *
 * This program and the accompanying materials are made available under the
 * terms of the Eclipse Public License 2.0 which is available at
 * https://www.eclipse.org/legal/epl-2.0.
 *
 * SPDX-License-Identifier: EPL-2.0
 */

/**
 * Sensors supported by LOTUSim (from lotusim_sensor_plugin.cpp) and the parameters the
 * user can set in the UI. Accessed via GET /sensors/catalog
 *
 * For now, KEEP IN SYNC with the LOTUSim plugin
 *
 * - `key` values are the SDF tag names, they are written as-is in the scenario file
 * - every sensor has an update rate and a pose (x y z roll pitch yaw)
 * - `hidden` parameters are written in the scenario but not shown in the form
 */

export interface SensorParamDef {
  key: string;
  label: string;
  unit?: string;
  default: number | boolean;
  hidden?: boolean;
}

// lidar companion of radar
export interface SensorCompanionDef {
  type: string;
  // its name is the name of the sensor plus this suffix
  nameSuffix: string;
  label: string;
  defaultUpdateRate: number;
  params: SensorParamDef[];
}

/** gaussian noise source of a sensor, with its default values */
export interface SensorNoiseGroupDef {
  key: string;
  label: string;
  mean: number;
  stddev: number;
}

export interface SensorTypeDef {
  type: string;
  label: string;
  defaultUpdateRate: number;
  params: SensorParamDef[];
  // present when the sensor supports the gaussian noise
  noise?: SensorNoiseGroupDef[];
  companion?: SensorCompanionDef;
}

export const sensorCatalog: SensorTypeDef[] = [
  {
    type: 'imu',
    label: 'IMU',
    defaultUpdateRate: 100,
    params: [],
    noise: [
      { key: 'angular_velocity', label: 'Angular velocity noise', mean: 0, stddev: 0.0001 },
      { key: 'linear_acceleration', label: 'Linear acceleration noise', mean: 0, stddev: 0.01 },
    ],
  },
  {
    type: 'ais',
    label: 'AIS',
    defaultUpdateRate: 1,
    params: [],
  },
  {
    type: 'subsea_pressure',
    label: 'Subsea pressure',
    defaultUpdateRate: 10,
    params: [],
    noise: [{ key: 'measurement', label: 'Measurement noise', mean: 0, stddev: 0.01 }],
  },
  {
    type: 'radar',
    label: 'Radar',
    defaultUpdateRate: 1,
    params: [
      { key: 'psf_ellipse_width', label: 'PSF ellipse width', default: 15000 },
      { key: 'psf_ellipse_height', label: 'PSF ellipse height', default: 5000 },
      { key: 'psf_range_factor', label: 'PSF range factor', default: 0.2 },
    ],
    companion: {
      type: 'gpu_lidar',
      nameSuffix: '_lidar',
      label: 'Lidar',
      defaultUpdateRate: 10,
      params: [
        { key: 'range_min', label: 'Min range', unit: 'm', default: 5 },
        { key: 'range_max', label: 'Max range', unit: 'm', default: 100 },
        { key: 'range_resolution', label: 'Range resolution', unit: 'm', default: 0.01 },
        { key: 'horizontal_samples', label: 'Horizontal samples', default: 360 },
        { key: 'horizontal_resolution', label: 'Horizontal resolution', default: 1 },
        { key: 'horizontal_min_angle', label: 'Horizontal min angle', unit: 'rad', default: -3.14159 },
        { key: 'horizontal_max_angle', label: 'Horizontal max angle', unit: 'rad', default: 3.14159 },
        { key: 'vertical_samples', label: 'Vertical samples', default: 1 },
        { key: 'vertical_min_angle', label: 'Vertical min angle', unit: 'rad', default: 0.2618 },
        { key: 'vertical_max_angle', label: 'Vertical max angle', unit: 'rad', default: 0.2618 },
        { key: 'noise_stddev', label: 'Noise stddev', unit: 'm', default: 0.01, hidden: true },
        { key: 'visualize', label: 'Visualize', default: true, hidden: true },
      ],
    },
  },
  {
    type: 'sector_scanner',
    label: 'Sector scanner',
    defaultUpdateRate: 1,
    params: [
      { key: 'sector_width_deg', label: 'Sector width', unit: 'deg', default: 45.0 },
      { key: 'vertical_beamwidth_deg', label: 'Vertical beamwidth', unit: 'deg', default: 30.0 },
      { key: 'dwell_time_s', label: 'Dwell time', unit: 's', default: 1.0 },
      { key: 'max_range', label: 'Max range', unit: 'm', default: 500.0 },
    ],
  },
];