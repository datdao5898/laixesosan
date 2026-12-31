import * as T from 'three';
import{GLTFLoader}from'three/examples/jsm/loaders/GLTFLoader.js';
import{RoundedBoxGeometry}from'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import{MeshoptSimplifier}from'meshoptimizer/simplifier';
import{mergeGeometries,mergeVertices}from'three/examples/jsm/utils/BufferGeometryUtils.js';
import{MeshoptDecoder}from'three/examples/jsm/libs/meshopt_decoder.module.js';
